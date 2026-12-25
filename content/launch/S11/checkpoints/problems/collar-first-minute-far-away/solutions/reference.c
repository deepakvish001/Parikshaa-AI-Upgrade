#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static char text[100005];
/* Returns the first minute with |x| + |y| >= d, or -1. */
long long first_far_minute(long long d, const char* s) {
    int n = strlen(s);
    long long x = 0, y = 0;
    long long* xs = (long long*)malloc(n * sizeof(long long));
    long long* ys = (long long*)malloc(n * sizeof(long long));
    for (int j = 0; j < n; j++) {
        char c = s[j];
        x += (c == 'E') - (c == 'W');
        y += (c == 'N') - (c == 'S');
        if (llabs(x) + llabs(y) >= d) return j + 1;
        xs[j] = x;
        ys[j] = y;
    }
    if (x == 0 && y == 0) return -1;
    long long day = 2 * d + 1, best = -1;
    for (int j = 1; j <= n; j++) {
        long long px = xs[j - 1], py = ys[j - 1];
        if (llabs(px + (day - 1) * x) + llabs(py + (day - 1) * y) >= d) {
            long long low = 1, high = day - 1;
            while (low < high) {
                long long mid = (low + high) / 2;
                if (llabs(px + mid * x) + llabs(py + mid * y) >= d) high = mid;
                else low = mid + 1;
            }
            day = low;
            best = low * n + j;
        }
    }
    free(xs);
    free(ys);
    return best;
}

int main(void) {
    long long d;
    if (scanf("%lld %100000s", &d, text) != 2) return 0;
    printf("%lld\n", first_far_minute(d, text));
    return 0;
}
