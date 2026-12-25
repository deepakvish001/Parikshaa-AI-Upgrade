#include <stddef.h>
#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    uint32_t pnr;
    int32_t fare;
    uint16_t seat;
    char cls;
    char quota;
} Ticket;

static int hexValue(char c) {
    return c <= '9' ? c - '0' : c - 'a' + 10;
}

int decodeLog(const char *hex, Ticket *out) {
    int n = 0;
    for (const char *p = hex; *p != '\0'; p += 24) {
        unsigned char b[12];
        for (int i = 0; i < 12; i++) {
            unsigned v;
            if (sscanf(p + 2 * i, "%2x", &v) != 1) return n;
            b[i] = (unsigned char)v;
        }
        Ticket *t = &out[n++];
        t->cls = (char)b[0];
        t->pnr = (uint32_t)b[1] << 24 | (uint32_t)b[2] << 16 | (uint32_t)b[3] << 8 | b[4];
        t->seat = (uint16_t)(b[5] << 8 | b[6]);
        t->quota = (char)b[7];
        uint32_t f = (uint32_t)b[8] << 24 | (uint32_t)b[9] << 16 | (uint32_t)b[10] << 8 | b[11];
        t->fare = f < 0x80000000u ? (int32_t)f : -(int32_t)(~f) - 1;
    }
    return n;
}

void encodeRecord(const Ticket *t, char out[25]) {
    const char *digits = "0123456789abcdef";
    uint32_t f = (uint32_t)t->fare;
    unsigned char b[12];
    b[0] = (unsigned char)t->cls;
    for (int i = 0; i < 4; i++) b[1 + i] = (unsigned char)(t->pnr >> (24 - 8 * i));
    b[5] = (unsigned char)(t->seat >> 8);
    b[6] = (unsigned char)t->seat;
    b[7] = (unsigned char)t->quota;
    for (int i = 0; i < 4; i++) b[8 + i] = (unsigned char)(f >> (24 - 8 * i));
    for (int i = 0; i < 12; i++) {
        out[2 * i] = digits[b[i] >> 4];
        out[2 * i + 1] = digits[b[i] & 15];
    }
    out[24] = '\0';
}

static char logText[24 * 30000 + 1];
static Ticket tickets[30000];

int main(void) {
    int k, q;
    if (scanf("%d %720000s %d", &k, logText, &q) != 3) return 0;
    size_t sum = sizeof(char) * 2 + sizeof(uint32_t) + sizeof(uint16_t) + sizeof(int32_t);
    puts(sizeof(Ticket) == sum ? "tight" : "padded");
    int n = decodeLog(logText, tickets);
    long long total = 0;
    for (int i = 0; i < n; i++) total += tickets[i].fare;
    printf("%d %lld\n", n, total);
    while (q--) {
        int i, d;
        char out[25];
        if (scanf("%d %d", &i, &d) != 2) return 0;
        Ticket *t = &tickets[i - 1];
        t->fare += d;
        encodeRecord(t, out);
        printf("%c %c %lu %u %ld %s\n", t->cls, t->quota, (unsigned long)t->pnr, (unsigned)t->seat, (long)t->fare, out);
    }
    return 0;
}
