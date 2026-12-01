#include <stdio.h>

/* Residues in [0, M) first; every product of 2 residues fits in long long. */
#define M 1000000007LL

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n;
        if (scanf("%d", &n) != 1) return 0;
        long long p = 1, pre = 0, q = 0;
        for (int k = 0; k < n; k++) {
            long long x;
            if (scanf("%lld", &x) != 1) return 0;
            long long r = ((x % M) + M) % M;
            q = (q + r * pre) % M;
            pre = (pre + r) % M;
            p = p * r % M;
        }
        printf("%lld %lld\n", p, q);
    }
    return 0;
}
