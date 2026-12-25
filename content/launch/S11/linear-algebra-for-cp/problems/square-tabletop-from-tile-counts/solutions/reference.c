#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long common_divisor(long long x, long long y) {
    while (y) {
        long long t = x % y;
        x = y;
        y = t;
    }
    return x;
}

long long square_selections(int n, const long long* a) {
    static long long base[2000], todo[8000];
    static unsigned long long pivots[1600][25];
    static char used[1600];
    int size = 0, top = 0;
    for (int i = 0; i < n; i++) todo[top++] = a[i];
    while (top) {
        long long x = todo[--top];
        if (x == 1) continue;
        int split = 0;
        for (int i = 0; i < size; i++) {
            long long b = base[i], g = common_divisor(x, b);
            if (g == 1) continue;
            base[i] = base[--size];
            todo[top++] = g;
            todo[top++] = b / g;
            todo[top++] = x / g;
            split = 1;
            break;
        }
        if (!split) base[size++] = x;
    }
    int cols = 0;
    for (int i = 0; i < size; i++) {
        long long r = llroundl(sqrtl((long double)base[i]));
        if (r * r != base[i]) base[cols++] = base[i];
    }
    int rank = 0;
    for (int i = 0; i < n; i++) {
        unsigned long long row[25] = {0};
        long long x = a[i];
        for (int k = 0; k < cols; k++)
            while (x % base[k] == 0) {
                x /= base[k];
                row[k >> 6] ^= 1ULL << (k & 63);
            }
        for (int k = cols - 1; k >= 0; k--) {
            if (!(row[k >> 6] >> (k & 63) & 1)) continue;
            if (!used[k]) {
                used[k] = 1;
                memcpy(pivots[k], row, sizeof(row));
                rank++;
                break;
            }
            for (int w = 0; w <= k >> 6; w++) row[w] ^= pivots[k][w];
        }
    }
    long long ways = 1;
    for (int i = rank; i < n; i++) ways = ways * 2 % 1000000007;
    return (ways + 1000000006) % 1000000007;
}

int main(void) {
    static long long a[100];
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    printf("%lld\n", square_selections(n, a));
    return 0;
}
