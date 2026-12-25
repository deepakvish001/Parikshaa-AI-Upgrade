#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* p: price a metre of the long fence, q: of each short side. Returns the area and writes x. */
long long best_plot(long long money, long long p, long long q, long long* best_x) {
    long long side = 2 * q, middle = money / (2 * p);
    long long low = middle - side - 2 > 1 ? middle - side - 2 : 1;
    long long high = 0;
    if (money >= side) {
        high = (money - side) / p;
        if (high > middle + side + 2) high = middle + side + 2;
    }
    long long best = 0, at = 0;
    for (long long x = low; x <= high; x++) {
        long long area = x * ((money - p * x) / side);
        if (area > best) {
            best = area;
            at = x;
        }
    }
    *best_x = at;
    return best;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long money, p, q, x;
        if (scanf("%lld %lld %lld", &money, &p, &q) != 3) return 0;
        long long area = best_plot(money, p, q, &x);
        printf("%lld %lld\n", area, x);
    }
    return 0;
}
