#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 998244353LL

/* Return the number of tilings of a 2 x n board, modulo MOD. */
long long count_layouts(int n) {
    long long before = 1, last = 1, half = 0;
    for (int i = 2; i <= n; i++) {
        long long next_half = (half + before) % MOD;
        long long next = (last + before + 2 * half) % MOD;
        half = next_half;
        before = last;
        last = next;
    }
    return last;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    printf("%lld\n", count_layouts(n));
    return 0;
}
