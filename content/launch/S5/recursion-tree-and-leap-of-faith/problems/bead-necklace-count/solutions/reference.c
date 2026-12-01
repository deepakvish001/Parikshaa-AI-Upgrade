#include <stdio.h>

/* Number of R beads among the first p beads of N(k), for 0 <= p <= 2^k - 1.
   N(k) = N(k - 1) + "G" + flip(N(k - 1)); one call per level, at most 60 deep.
   p can be close to 2^60, so it is long long, and every shift is 1LL << ... */
long long red_prefix(int k, long long p) {
    if (k == 1) return p;
    long long mid = 1LL << (k - 1); /* the middle bead, always G */
    /* Leap of faith: the first p beads all lie in the copy of N(k - 1). */
    if (p < mid) return red_prefix(k - 1, p);
    /* Past the middle: q mirrored beads, whose R count is q - (R in the last q beads of N(k - 1)).
       The R of N(k - 1) cancel: answer = q + red_prefix(k - 1, 2^k - 1 - p). */
    long long q = p - mid;
    long long back = (1LL << k) - 1 - p;
    return q + red_prefix(k - 1, back);
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int k;
        long long p;
        scanf("%d %lld", &k, &p);
        printf("%lld\n", red_prefix(k, p));
    }
    return 0;
}
