#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Return the number of lattice points with x + y even on the segment. */
long long dots_under(long long x1, long long y1, long long x2, long long y2) {
    long long dx = x2 - x1, dy = y2 - y1;
    long long a = llabs(dx), b = llabs(dy);
    while (b) {
        long long r = a % b;
        a = b;
        b = r;
    }
    long long g = a;
    long long first = llabs(x1 + y1) % 2;
    if (g == 0) return 1 - first;
    if ((dx / g + dy / g) % 2 == 0) return first ? 0 : g + 1;
    return first ? (g + 1) / 2 : g / 2 + 1;
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    while (q--) {
        long long x1, y1, x2, y2;
        if (scanf("%lld %lld %lld %lld", &x1, &y1, &x2, &y2) != 4) break;
        printf("%lld\n", dots_under(x1, y1, x2, y2));
    }
    return 0;
}
