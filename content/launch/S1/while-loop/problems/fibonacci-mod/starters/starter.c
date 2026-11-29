#include <stdio.h>

int main(void) {
    const long long MOD = 1000000007LL;
    int n;
    if (scanf("%d", &n) != 1) return 0;   /* n is already read */

    /* yahan likho: keep a = F(i) and b = F(i + 1) as long long, starting at i = 0; while i < n,
       move both one step on (taking % MOD); then print a with %lld */

    return 0;
}
