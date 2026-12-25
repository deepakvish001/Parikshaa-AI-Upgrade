#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long down(long long a, long long b) { /* b > 0 */
    return a >= 0 ? a / b : -((-a + b - 1) / b);
}

/* Corner i is at (x[i], y[i]). Returns the number of squares. */
long long count_squares(int n, const long long* x, const long long* y) {
    long long area = 0, left = x[0], right = x[0];
    for (int i = 0; i < n; i++) {
        int j = (i + n - 1) % n;
        area += x[j] * y[i] - y[j] * x[i];
        if (x[i] < left) left = x[i];
        if (x[i] > right) right = x[i];
    }
    long long width = right - left;
    long long* low = (long long*)malloc((width + 1) * sizeof(long long));
    long long* high = (long long*)malloc((width + 1) * sizeof(long long));
    for (int i = 0; i < n; i++) {
        int j = (i + n - 1) % n;
        int from = area > 0 ? j : i, to = area > 0 ? i : j;
        long long ax = x[from], ay = y[from], bx = x[to], by = y[to];
        if (bx > ax) {
            for (long long a = ax; a <= bx; a++) low[a - left] = -down(-(ay * (bx - ax) + (by - ay) * (a - ax)), bx - ax);
        } else if (bx < ax) {
            for (long long a = bx; a <= ax; a++) high[a - left] = down(by * (ax - bx) + (ay - by) * (a - bx), ax - bx);
        }
    }
    long long total = 0;
    for (long long a = 0; a < width; a++) {
        long long top = high[a] < high[a + 1] ? high[a] : high[a + 1];
        long long bottom = low[a] > low[a + 1] ? low[a] : low[a + 1];
        if (top > bottom) total += top - bottom;
    }
    free(low);
    free(high);
    return total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long* x = (long long*)malloc(n * sizeof(long long));
    long long* y = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld %lld", &x[i], &y[i]);
    printf("%lld\n", count_squares(n, x, y));
    free(x);
    free(y);
    return 0;
}
