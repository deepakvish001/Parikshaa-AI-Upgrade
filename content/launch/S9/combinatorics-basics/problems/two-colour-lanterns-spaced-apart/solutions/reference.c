#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define M 1000000007LL
static long long *fact, *inv;

static long long pick(int a, int c) {
    return fact[a] * inv[c] % M * inv[a - c] % M;
}

static long long cuts(int items, int blocks) {
    if (items == 0 || blocks == 0) return items == blocks;
    if (blocks > items) return 0;
    return pick(items - 1, blocks - 1);
}

long long count_rows(int n, int r, int y, int p, int q) {
    int size = n + r + y + 1;
    fact = (long long*)malloc(size * sizeof(long long));
    inv = (long long*)malloc(size * sizeof(long long));
    fact[0] = 1;
    for (int i = 1; i < size; i++) fact[i] = fact[i - 1] * i % M;
    long long b = fact[size - 1], e = M - 2, last = 1;
    for (; e > 0; e >>= 1, b = b * b % M)
        if (e & 1) last = last * b % M;
    inv[size - 1] = last;
    for (int i = size - 1; i > 0; i--) inv[i - 1] = inv[i] * i % M;
    long long total = 0;
    for (int x = 0; x <= r; x++) {
        int top = y < x + 1 ? y : x + 1;
        for (int z = x > 0 ? x - 1 : 0; z <= top; z++) {
            long long rest = (long long)n - r - y - (long long)(r - x) * p - (long long)(y - z) * q;
            if (rest >= 0) {
                long long orders = (x == z && x > 0) ? 2 : 1;
                long long words = orders * cuts(r, x) % M * cuts(y, z) % M;
                total = (total + words * pick((int)rest + r + y, r + y)) % M;
            }
        }
    }
    free(fact);
    free(inv);
    return total;
}

int main(void) {
    int n, r, y, p, q;
    if (scanf("%d %d %d %d %d", &n, &r, &y, &p, &q) != 5) return 0;
    printf("%lld\n", count_rows(n, r, y, p, q));
    return 0;
}
