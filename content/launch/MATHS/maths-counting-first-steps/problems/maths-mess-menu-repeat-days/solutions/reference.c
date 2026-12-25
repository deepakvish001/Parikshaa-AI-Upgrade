#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* n days, k dishes. Returns the plans with a neighbouring repeat, modulo 1000000007. */
long long count_repeat_plans(int n, int k) {
    const long long mod = 1000000007LL;
    long long every = 1, none = 1;
    for (int day = 1; day <= n; day++) {
        every = every * k % mod;
        none = none * (day == 1 ? k : k - 1) % mod;
    }
    return (every - none + mod) % mod;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    printf("%lld\n", count_repeat_plans(n, k));
    return 0;
}
