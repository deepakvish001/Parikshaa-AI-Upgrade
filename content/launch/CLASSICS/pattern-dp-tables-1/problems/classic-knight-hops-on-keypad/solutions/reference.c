#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Return the number of codes of n digits, modulo 1000000007. */
long long count_codes(int n) {
    const long long mod = 1000000007;
    const int size[10] = {2, 2, 2, 2, 3, 0, 3, 2, 2, 2};
    const int jumps[10][3] = {{4, 6}, {6, 8}, {7, 9}, {4, 8}, {0, 3, 9}, {0}, {0, 1, 7}, {2, 6}, {1, 3}, {2, 4}};
    long long ways[10], fresh[10];
    for (int d = 0; d < 10; d++) ways[d] = 1;
    for (int length = 2; length <= n; length++) {
        for (int d = 0; d < 10; d++) {
            long long sum = 0;
            for (int i = 0; i < size[d]; i++) sum += ways[jumps[d][i]];
            fresh[d] = sum % mod;
        }
        for (int d = 0; d < 10; d++) ways[d] = fresh[d];
    }
    long long total = 0;
    for (int d = 0; d < 10; d++) total += ways[d];
    return total % mod;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    printf("%lld\n", count_codes(n));
    return 0;
}
