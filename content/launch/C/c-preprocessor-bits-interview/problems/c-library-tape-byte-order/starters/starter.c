#include <stdio.h>
#include <stdint.h>

#define MAXN 120000

static unsigned char tape[MAXN];

// word_at, prepare and record_sum
uint32_t word_at(const unsigned char *b, char order) {
    return 0;
}
void prepare(int n) {
}
uint64_t record_sum(char order, int p, int k) {
    return 0;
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
