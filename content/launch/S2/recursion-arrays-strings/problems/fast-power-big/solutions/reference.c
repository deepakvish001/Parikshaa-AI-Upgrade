#include <stdio.h>

#define MOD 998244353LL

int frames = 0;

long long fast_pow(long long b, long long e) {
    /* fast_pow calls itself only once, so every call is one frame deeper: calls = depth. */
    frames++;
    /* Base case: b^0 = 1. This is a frame too. */
    if (e == 0) return 1;
    /* Leap of faith: half = b^(e / 2) % MOD. Call ONCE, then square. */
    long long half = fast_pow(b, e / 2);
    long long result = half * half % MOD;
    /* e odd: e = 2 * (e / 2) + 1, so one more b. */
    if (e % 2 == 1) result = result * b % MOD;
    return result;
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
