#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long common(long long a, long long b) {
    if (a < 0) a = -a;
    if (b < 0) b = -b;
    while (b) {
        long long t = a % b;
        a = b;
        b = t;
    }
    return a;
}
long long even_cut(int n, const long long* xs, const long long* ys) {
    long long* area = (long long*)calloc(n, sizeof(long long));
    long long* edge = (long long*)calloc(n, sizeof(long long));
    for (int k = 1; k < n; k++) {
        area[k] = area[k - 1] + xs[k - 1] * ys[k] - ys[k - 1] * xs[k];
        edge[k] = edge[k - 1] + common(xs[k] - xs[k - 1], ys[k] - ys[k - 1]);
    }
    long long whole = area[n - 1] + xs[n - 1] * ys[0] - ys[n - 1] * xs[0];
    long long around = edge[n - 1] + common(xs[0] - xs[n - 1], ys[0] - ys[n - 1]);
    long long inside = (whole - around) / 2 + 1;
    long long best = -1;
    int j = 2;
    for (int i = 0; i < n - 2; i++) {
        int last = i == 0 ? n - 2 : n - 1;
        if (j < i + 2) j = i + 2;
        long long base = -area[i] + edge[i] + 1;
        while (j < last && base + area[j] + xs[j] * ys[i] - ys[j] * xs[i] - edge[j] < inside) j++;
        for (int c = j - 1; c <= j; c++) {
            if (c >= i + 2) {
                long long gap = base + area[c] + xs[c] * ys[i] - ys[c] * xs[i] - edge[c] - inside;
                if (gap < 0) gap = -gap;
                if (best < 0 || gap < best) best = gap;
            }
        }
    }
    free(area);
    free(edge);
    return best;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long* xs = (long long*)malloc(n * sizeof(long long));
    long long* ys = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld %lld", &xs[i], &ys[i]);
    printf("%lld\n", even_cut(n, xs, ys));
    free(xs);
    free(ys);
    return 0;
}
