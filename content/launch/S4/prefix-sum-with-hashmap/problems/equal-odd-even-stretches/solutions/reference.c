#include <stdio.h>
#include <stdlib.h>

/* The balance stays between -n and n, so an array of size 2n + 1, shifted by n, can play the
   role of the hash map: cnt[bal + n] = how many earlier balances equal bal. */
int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long *cnt = calloc((size_t)(2 * n + 1), sizeof(long long));
    int bal = 0;
    long long ans = 0;
    cnt[n] = 1;   /* bal[0] = 0 */
    for (int i = 1; i <= n; i++) {
        long long x;
        scanf("%lld", &x);
        bal += (x % 2 != 0) ? 1 : -1;   /* odd: +1, even: -1 (-7 % 2 is -1, still odd) */
        ans += cnt[bal + n];
        cnt[bal + n]++;
    }
    printf("%lld\n", ans);
    free(cnt);
    return 0;
}
