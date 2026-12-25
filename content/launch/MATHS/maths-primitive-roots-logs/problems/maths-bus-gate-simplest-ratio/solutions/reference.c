#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Writes p, q and the moves for the simplest fraction in [a/b, c/d). */
void gate_ratio(long long a, long long b, long long c, long long d, long long* out) {
    long long lp = 0, lq = 1, rp = 1, rq = 0, moves = 0;
    while (1) {
        long long mp = lp + rp, mq = lq + rq, k;
        if (mp * b < a * mq) {
            k = (a * lq - lp * b - 1) / (rp * b - a * rq);
            lp += k * rp;
            lq += k * rq;
        } else if (mp * d >= c * mq) {
            k = (rp * d - c * rq) / (c * lq - lp * d);
            rp += k * lp;
            rq += k * lq;
        } else {
            out[0] = mp;
            out[1] = mq;
            out[2] = moves;
            return;
        }
        moves += k;
    }
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long a, b, c, d, out[3];
        if (scanf("%lld %lld %lld %lld", &a, &b, &c, &d) != 4) return 0;
        gate_ratio(a, b, c, d, out);
        printf("%lld %lld %lld\n", out[0], out[1], out[2]);
    }
    return 0;
}
