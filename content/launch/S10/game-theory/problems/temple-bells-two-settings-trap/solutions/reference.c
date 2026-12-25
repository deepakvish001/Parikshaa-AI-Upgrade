#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int high_bit(long long x) { return 63 - __builtin_clzll((unsigned long long)x); }
static long long basis[61];
static int owner[61];

static int reachable(long long x, int start) {
    while (x) {
        int p = high_bit(x);
        if (owner[p] < start) return 0;
        x ^= basis[p];
    }
    return 1;
}

/* a[i], b[i]: the two settings of bell i + 1. Write the setting into letters (n + 1 bytes) and return the count, or -1. */
long long set_bells(int n, const long long* a, const long long* b, char* letters) {
    for (int p = 0; p < 61; p++) owner[p] = -1;
    long long need = 0;
    for (int i = 0; i < n; i++) need ^= a[i];
    int rank = 0;
    for (int i = n - 1; i >= 0; i--) {
        long long x = a[i] ^ b[i];
        while (x) {
            int p = high_bit(x);
            if (!basis[p]) {
                basis[p] = x;
                owner[p] = i;
                rank++;
                break;
            }
            x ^= basis[p];
        }
    }
    if (!reachable(need, 0)) return -1;
    for (int i = 0; i < n; i++) {
        if (reachable(need, i + 1)) {
            letters[i] = 'A';
        } else {
            need ^= a[i] ^ b[i];
            letters[i] = 'B';
        }
    }
    letters[n] = 0;
    long long ways = 1;
    for (int i = 0; i < n - rank; i++) ways = ways * 2 % 1000000007;
    return ways;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long* a = (long long*)malloc(n * sizeof(long long));
    long long* b = (long long*)malloc(n * sizeof(long long));
    char* letters = (char*)malloc(n + 1);
    for (int i = 0; i < n; i++) scanf("%lld %lld", &a[i], &b[i]);
    long long ways = set_bells(n, a, b, letters);
    if (ways < 0) printf("-1\n");
    else printf("%lld\n%s\n", ways, letters);
    free(a);
    free(b);
    free(letters);
    return 0;
}
