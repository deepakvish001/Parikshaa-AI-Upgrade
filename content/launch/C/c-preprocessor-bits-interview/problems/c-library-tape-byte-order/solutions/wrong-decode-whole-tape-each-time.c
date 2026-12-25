#include <stdio.h>
#include <stdint.h>

#define MAXN 120000

static unsigned char tape[MAXN];

static uint64_t run[2][MAXN];

uint32_t word_at(const unsigned char *b, char order) {
    if (order == 'B')
        return (uint32_t)b[0] << 24 | (uint32_t)b[1] << 16 | (uint32_t)b[2] << 8 | b[3];
    return (uint32_t)b[3] << 24 | (uint32_t)b[2] << 16 | (uint32_t)b[1] << 8 | b[0];
}

void prepare(int n) {
    for (int side = 0; side < 2; side++)
        for (int i = 0; i + 4 <= n; i++)
            run[side][i] = word_at(tape + i, side ? 'L' : 'B') + (i >= 4 ? run[side][i - 4] : 0);
}

uint64_t record_sum(char order, int p, int k) {
    static uint32_t value[MAXN];
    for (int i = 0; i + 4 <= MAXN; i++)
        value[i] = word_at(tape + i, order);
    uint64_t sum = 0;
    for (int i = 0; i < k; i++) sum += value[p + 4 * i];
    return sum;
}

static int digit(int c) {
    return c <= '9' ? c - '0' : (c | 32) - 'a' + 10;
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    for (int i = 0; i < n; i++) {
        char hi, lo;
        if (scanf(" %c%c", &hi, &lo) != 2) return 0;
        tape[i] = (unsigned char)(digit(hi) * 16 + digit(lo));
    }
    prepare(n);
    while (q--) {
        char order;
        int p, k;
        if (scanf(" %c %d %d", &order, &p, &k) != 3) break;
        printf("%llu\n", (unsigned long long)record_sum(order, p, k));
    }
    return 0;
}
