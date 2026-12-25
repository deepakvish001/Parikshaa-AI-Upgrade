#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long common(long long a, long long b) {
    while (b) {
        long long t = a % b;
        a = b;
        b = t;
    }
    return a;
}

/* cost[i] is the gas at degree i, for i = 1..n-1. Writes the fraction x[t] / y[t] of each start. */
void best_plans(int n, const long long* price, const long long* cost, int q, const int* starts, long long* x, long long* y) {
    long long* h = (long long*)calloc(n + 1, sizeof(long long));
    long long* v = (long long*)calloc(n + 1, sizeof(long long));
    int* hull = (int*)malloc((n + 1) * sizeof(int));
    int size = 0;
    for (int i = 1; i < n; i++) h[i + 1] = 2 * h[i] - h[i - 1] + 2 * cost[i];
    for (int i = 0; i <= n; i++) v[i] = price[i] - h[i];
    for (int i = 0; i <= n; i++) {
        if (price[i] < 0) continue;
        while (size > 1) {
            int a = hull[size - 2], b = hull[size - 1];
            if ((v[b] - v[a]) * (i - b) > (v[i] - v[b]) * (b - a)) break;
            size--;
        }
        hull[size++] = i;
    }
    for (int t = 0; t < q; t++) {
        int s = starts[t], lo = 0, hi = size - 1;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (hull[mid] < s) lo = mid + 1;
            else hi = mid;
        }
        int b = hull[lo];
        if (b == s) {
            x[t] = price[s];
            y[t] = 1;
            continue;
        }
        int a = hull[lo - 1];
        long long top = (v[a] + h[s]) * (b - a) + (v[b] - v[a]) * (s - a);
        long long g = common(top < 0 ? -top : top, b - a);
        x[t] = top / g;
        y[t] = (b - a) / g;
    }
    free(h);
    free(v);
    free(hull);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    long long* price = (long long*)calloc(n + 1, sizeof(long long));
    long long* cost = (long long*)calloc(n + 1, sizeof(long long));
    int* starts = (int*)malloc(q * sizeof(int));
    long long* x = (long long*)malloc(q * sizeof(long long));
    long long* y = (long long*)malloc(q * sizeof(long long));
    for (int i = 0; i <= n; i++) scanf("%lld", &price[i]);
    for (int i = 1; i < n; i++) scanf("%lld", &cost[i]);
    for (int t = 0; t < q; t++) scanf("%d", &starts[t]);
    best_plans(n, price, cost, q, starts, x, y);
    for (int t = 0; t < q; t++) printf("%lld %lld\n", x[t], y[t]);
    free(price);
    free(cost);
    free(starts);
    free(x);
    free(y);
    return 0;
}
