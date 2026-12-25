#include <stddef.h>
#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

// TODO: order the members so that there is no padding, then decode and encode
typedef struct { char cls; uint32_t pnr; uint16_t seat; int32_t fare; char quota; } Ticket;
int decodeLog(const char *hex, Ticket *out) { return 0; }
void encodeRecord(const Ticket *t, char out[25]) { out[0] = '\0'; }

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
