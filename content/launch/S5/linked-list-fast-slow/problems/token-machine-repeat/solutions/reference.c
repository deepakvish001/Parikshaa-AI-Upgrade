#include <stdio.h>

/* x < m <= 10^9, so x * x is up to about 10^18: it needs 64 bits (long long). */
long long next_token(long long x, long long c, long long m) {
    return (x * x + c) % m;
}

/* Floyd on the sequence x0, f(x0), f(f(x0)), ... Writes the first repeating press and the loop length. */
void repeat_info(long long x0, long long c, long long m, long long *presses, long long *lam_out) {
    long long slow = next_token(x0, c, m);
    long long fast = next_token(next_token(x0, c, m), c, m);
    while (slow != fast) {
        slow = next_token(slow, c, m);
        fast = next_token(next_token(fast, c, m), c, m);
    }
    long long mu = 0;
    slow = x0;
    while (slow != fast) {
        slow = next_token(slow, c, m);
        fast = next_token(fast, c, m);
        mu++;
    }
    long long lam = 1;
    long long cur = next_token(slow, c, m);
    while (cur != slow) {
        cur = next_token(cur, c, m);
        lam++;
    }
    *presses = mu + lam;
    *lam_out = lam;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long m, c, x0, presses, lam;
        scanf("%lld %lld %lld", &m, &c, &x0);
        repeat_info(x0, c, m, &presses, &lam);
        printf("%lld %lld\n", presses, lam);
    }
    return 0;
}
