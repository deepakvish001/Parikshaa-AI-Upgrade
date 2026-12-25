#include <stdio.h>
#include <stdint.h>

static uint64_t below(uint64_t x, uint32_t working) {
    uint64_t total = 0;
    for (int b = 0; b < 32; b++) {
        if (!((working >> b) & 1u)) continue;
        uint64_t half = (uint64_t)1 << b, cycle = half << 1;
        uint64_t rest = x % cycle;
        total += x / cycle * half + (rest > half ? rest - half : 0);
    }
    return total;
}

uint64_t flashes(uint32_t l, uint32_t r, uint32_t working) {
    return (uint32_t)(below((uint64_t)r + 1, working) - below(l, working));
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        unsigned long long l, r, working;
        if (scanf("%llu %llu %llu", &l, &r, &working) != 3) break;
        printf("%llu\n", (unsigned long long)flashes((uint32_t)l, (uint32_t)r, (uint32_t)working));
    }
    return 0;
}
