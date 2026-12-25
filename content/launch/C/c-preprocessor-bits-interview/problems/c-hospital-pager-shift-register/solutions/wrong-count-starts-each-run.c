#include <stdio.h>
#include <stdint.h>

static uint32_t reg;
static unsigned long long alarms;

static unsigned long long count = 0;

void receive_run(unsigned b, long long k) {
    count = 0;
    long long head = k < 4 ? k : 4;
    for (long long i = 0; i < head; i++) {
        count++;
        reg = reg << 8 | b;
        if (count % 3 == 0 && ((reg >> 24) ^ (reg & 255u & 1u)))
            alarms++;
    }
    unsigned long long rest = (unsigned long long)(k - head);
    if ((reg >> 24) ^ (reg & 255u & 1u))
        alarms += (count + rest) / 3 - count / 3;
    count += rest;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        unsigned b;
        long long k;
        if (scanf("%u %lld", &b, &k) != 2) break;
        receive_run(b, k);
        printf("%02X%02X%02X%02X %llu\n", reg & 255u, (reg >> 8) & 255u,
               (reg >> 16) & 255u, reg >> 24, alarms);
    }
    return 0;
}
