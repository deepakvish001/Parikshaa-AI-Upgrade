#include <stdio.h>

/* c is up to 10^18, so everything is long long. No double anywhere. */
long long seconds_needed(long long c, long long s) {
    long long full = c / s;
    if (c % s > 0) full = full + 1;
    return full;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    for (int i = 0; i < t; i++) {
        long long c, s;
        scanf("%lld %lld", &c, &s);
        printf("%lld\n", seconds_needed(c, s));
    }
    return 0;
}
