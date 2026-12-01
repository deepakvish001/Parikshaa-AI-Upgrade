#include <stdio.h>

/* s needs 64 bits: long long. */
void solve(long long n, long long s) {
    /* TODO: print n different positive integers with sum s (any), or -1, and a newline */
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long n, s;
        if (scanf("%lld %lld", &n, &s) != 2) return 0;
        solve(n, s);
    }
    return 0;
}
