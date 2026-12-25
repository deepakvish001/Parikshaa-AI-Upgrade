#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Hot water for w minutes, none for r minutes, repeating from minute 0. Returns when the bath ends, or -1. */
long long finish_minute(long long w, long long r, long long t, long long d) {
    if (d > w) return -1;
    long long passed = t % (w + r);
    if (passed + d <= w) return t + d;
    return t - passed + w + r + d;
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    while (q--) {
        long long w, r, t, d;
        if (scanf("%lld %lld %lld %lld", &w, &r, &t, &d) != 4) return 0;
        printf("%lld\n", finish_minute(w, r, t, d));
    }
    return 0;
}
