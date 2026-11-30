#include <stdio.h>

/* nCr without big factorials: multiply first, then divide, step by step. */
long long ncr(int n, int r) {
    if (r > n - r) r = n - r; /* C(n, r) = C(n, n - r) */
    long long c = 1;
    for (int i = 0; i < r; i++) {
        c = c * (n - i) / (i + 1); /* now c is C(n, i + 1) */
    }
    return c;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n, r;
        scanf("%d %d", &n, &r);
        printf("%lld\n", ncr(n, r));
    }
    return 0;
}
