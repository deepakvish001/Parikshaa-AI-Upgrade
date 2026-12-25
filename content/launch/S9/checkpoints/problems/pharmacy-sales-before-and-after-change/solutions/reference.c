#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int d[100005];
static long long extra_ = 0;
static void change(int code, int by) {
    int old = d[code];
    d[code] = old + by;
    extra_ += (old + by > 0 ? old + by : 0) - (old > 0 ? old : 0);
}
/* a[0..n-1] are the codes. Writes the smallest difference and the number of moments with it. */
void calmest(int n, int w, const int* a, long long* out_best, int* out_times) {
    for (int i = 0; i < w; i++) {
        change(a[i], -1);
        change(a[i + w], 1);
    }
    long long best = extra_;
    int times = 1;
    for (int p = w + 1; p <= n - w; p++) {
        change(a[p - w - 1], 1);
        change(a[p - 1], -2);
        change(a[p + w - 1], 1);
        if (extra_ < best) {
            best = extra_;
            times = 1;
        } else if (extra_ == best) {
            times++;
        }
    }
    *out_best = best;
    *out_times = times;
}

int main(void) {
    int n, w;
    if (scanf("%d %d", &n, &w) != 2) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    long long best;
    int times;
    calmest(n, w, a, &best, &times);
    printf("%lld %d\n", best, times);
    free(a);
    return 0;
}
