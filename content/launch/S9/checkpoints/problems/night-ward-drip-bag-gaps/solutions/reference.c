#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* A bag holds v ml, gives r ml a minute, the nurse looks every c minutes. Returns the dry minutes in the first T. */
long long dry_minutes(long long v, long long r, long long c, long long T) {
    long long lasts = (v + r - 1) / r;
    long long round_length = (lasts + c - 1) / c * c;
    long long rest = T % round_length - lasts;
    return T / round_length * (round_length - lasts) + (rest > 0 ? rest : 0);
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    while (q--) {
        long long v, r, c, T;
        if (scanf("%lld %lld %lld %lld", &v, &r, &c, &T) != 4) return 0;
        printf("%lld\n", dry_minutes(v, r, c, T));
    }
    return 0;
}
