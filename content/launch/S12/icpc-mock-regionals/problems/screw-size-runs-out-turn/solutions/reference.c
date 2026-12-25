#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MODP 998244353LL

static long long power(long long b, long long e) {
    long long r = 1;
    for (; e; e >>= 1, b = b * b % MODP)
        if (e & 1) r = r * b % MODP;
    return r;
}
/* c[0] is the number of screws of size 1. Writes the m probabilities mod 998244353. */
void run_out_chances(int m, const int* c, long long* result) {
    int total = 0;
    for (int i = 1; i < m; i++) total += c[i];
    int width = total + 1;
    int* ways = (int*)calloc((size_t)m * width, sizeof(int));
    ways[0] = 1;
    for (int i = 1; i < m; i++) {
        for (int j = i; j > 0; j--) {
            int* row = ways + (size_t)j * width;
            int* prev = row - width;
            for (int s = total; s >= c[i]; s--) row[s] = (row[s] + (long long)prev[s - c[i]]) % MODP;
        }
    }
    long long* inverse = (long long*)malloc(width * sizeof(long long));
    for (int s = 0; s <= total; s++) inverse[s] = power(c[0] + s, MODP - 2);
    long long group[64], choose[64][64];
    for (int j = 0; j < m; j++) {
        long long sum = 0;
        for (int s = 0; s <= total; s++) sum = (sum + ways[(size_t)j * width + s] * inverse[s]) % MODP;
        group[j] = sum * c[0] % MODP;
    }
    for (int j = 0; j < m; j++) {
        choose[j][0] = 1;
        for (int r = 1; r <= j; r++) choose[j][r] = (choose[j - 1][r - 1] + (r < j ? choose[j - 1][r] : 0)) % MODP;
    }
    for (int r = 0; r < m; r++) {
        long long value = 0;
        for (int j = r; j < m; j++) {
            long long term = choose[j][r] * group[j] % MODP;
            value = (value + ((j - r) % 2 ? MODP - term : term)) % MODP;
        }
        result[r] = value;
    }
    free(ways);
    free(inverse);
}

int main(void) {
    int m;
    if (scanf("%d", &m) != 1) return 0;
    int c[64];
    for (int i = 0; i < m; i++) scanf("%d", &c[i]);
    long long result[64];
    run_out_chances(m, c, result);
    for (int i = 0; i < m; i++) printf("%lld%c", result[i], i + 1 < m ? ' ' : '\n');
    return 0;
}
