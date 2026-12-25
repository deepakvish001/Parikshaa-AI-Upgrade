#include <stdio.h>
#include <stdint.h>

static uint32_t reg;
static unsigned long long alarms;

// change reg and alarms as k calls of receive(b) would
void receive_run(unsigned b, long long k) {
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
