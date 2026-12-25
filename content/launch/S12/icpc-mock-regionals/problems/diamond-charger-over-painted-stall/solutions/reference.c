#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns twice the area shared by the mat and the stall. */
long long shared_area(long long cx, long long cy, long long r, long long x1, long long y1, long long x2, long long y2) {
    long long total = 0;
    for (int i = 0; i < 2; i++) {
        for (int j = 0; j < 2; j++) {
            long long dx = (i ? x2 : x1) - cx, dy = (j ? y2 : y1) - cy;
            long long a = llabs(dx) < r ? llabs(dx) : r;
            long long b = llabs(dy) < r ? llabs(dy) : r;
            long long over = a + b > r ? a + b - r : 0;
            long long part = 2 * a * b - over * over;
            int sign = (i ? 1 : -1) * (j ? 1 : -1) * (dx >= 0 ? 1 : -1) * (dy >= 0 ? 1 : -1);
            total += sign * part;
        }
    }
    return total;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long v[7];
        for (int i = 0; i < 7; i++)
            if (scanf("%lld", &v[i]) != 1) return 0;
        printf("%lld\n", shared_area(v[0], v[1], v[2], v[3], v[4], v[5], v[6]));
    }
    return 0;
}
