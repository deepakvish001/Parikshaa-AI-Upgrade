#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* a singers and b drummers. Returns the number of splits modulo 1000000007. */
long long count_lineups(int a, int b) {
    const long long mod = 1000000007LL;
    int top = a > b ? a : b;
    long long* row = (long long*)calloc(top + 1, sizeof(long long));
    long long* first = (long long*)calloc(top + 1, sizeof(long long));
    long long* second = (long long*)calloc(top + 1, sizeof(long long));
    row[0] = 1;
    for (int n = 1; n <= top; n++) {
        for (int k = n; k >= 1; k--) row[k] = (k * row[k] + row[k - 1]) % mod;
        row[0] = 0;
        if (n == a) memcpy(first, row, (top + 1) * sizeof(long long));
        if (n == b) memcpy(second, row, (top + 1) * sizeof(long long));
    }
    long long total = 0, ways = 1;
    for (int k = 1; k <= a && k <= b; k++) {
        ways = ways * k % mod;
        total = (total + ways * first[k] % mod * second[k]) % mod;
    }
    free(row);
    free(first);
    free(second);
    return total;
}

int main(void) {
    int a, b;
    if (scanf("%d %d", &a, &b) != 2) return 0;
    printf("%lld\n", count_lineups(a, b));
    return 0;
}
