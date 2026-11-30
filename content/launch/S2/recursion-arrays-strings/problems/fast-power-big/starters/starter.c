#include <stdio.h>

#define MOD 998244353LL

int frames = 0;

/* Return b^e % MOD by fast power: half = fast_pow(b, e / 2) ONCE, square it, times b if e is odd.
   Take % MOD after every product. Base case: e == 0 returns 1.
   Add 1 to frames in every call (the e == 0 call too). */
long long fast_pow(long long b, long long e) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long b, e;
        scanf("%lld %lld", &b, &e);
        b %= MOD;
        frames = 0;
        long long value = fast_pow(b, e);
        printf("%lld %d\n", value, frames);
    }
    return 0;
}
