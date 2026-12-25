#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* counts[0] is flavour 1. Returns the number of shelves modulo 1000000007. */
long long count_shelves(int m, const int* counts) {
    const long long mod = 1000000007LL;
    static int table[2001][2001];
    if (counts[0] == 0) return 0;
    int size = -1;
    for (int i = 0; i < m; i++) size += counts[i];
    for (int i = 0; i <= size; i++) {
        table[i][0] = 1;
        for (int j = 1; j <= i; j++) table[i][j] = (int)((table[i - 1][j - 1] + (long long)(j < i ? table[i - 1][j] : 0)) % mod);
    }
    long long ways = 1;
    int total = 0;
    for (int i = 0; i < m; i++) {
        int c = counts[i] - (i == 0 ? 1 : 0);
        total += c;
        ways = ways * table[total][c] % mod;
    }
    return ways;
}

int main(void) {
    int m;
    if (scanf("%d", &m) != 1) return 0;
    int* counts = (int*)malloc(m * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d", &counts[i]);
    printf("%lld\n", count_shelves(m, counts));
    free(counts);
    return 0;
}
