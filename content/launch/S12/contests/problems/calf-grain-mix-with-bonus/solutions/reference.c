#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_protein(const void* a, const void* b) {
    const int* p = (const int*)a;
    const int* q = (const int*)b;
    if (p[0] != q[0]) return p[0] - q[0];
    return p[1] - q[1];
}

/* grains[i] = {protein, price}, days[j] = {L, R, s}. Write out[j] = {p, d}, with d = 0 when no mix fits. */
void cheapest_mix(int n, int grains[][2], int q, int days[][3], long long out[][2]) {
    qsort(grains, n, sizeof grains[0], by_protein);
    long long* xs = (long long*)malloc(n * sizeof(long long));
    long long* ys = (long long*)malloc(n * sizeof(long long));
    int m = 0;
    for (int i = 0; i < n; i++) {
        long long x = grains[i][0], y = grains[i][1];
        if (m > 0 && xs[m - 1] == x) continue;
        while (m > 1 && (xs[m - 1] - xs[m - 2]) * (y - ys[m - 2]) <= (ys[m - 1] - ys[m - 2]) * (x - xs[m - 2])) m--;
        xs[m] = x;
        ys[m] = y;
        m++;
    }
    for (int j = 0; j < q; j++) {
        long long low = days[j][0] > xs[0] ? days[j][0] : xs[0];
        long long high = days[j][1] < xs[m - 1] ? days[j][1] : xs[m - 1];
        long long s = days[j][2];
        out[j][0] = out[j][1] = 0;
        if (low > high) continue;
        int lo = 0, hi = m - 1;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (ys[mid + 1] - ys[mid] >= s * (xs[mid + 1] - xs[mid])) hi = mid;
            else lo = mid + 1;
        }
        long long t = xs[lo];
        if (t < low) t = low;
        if (t > high) t = high;
        int a = 0, b = m - 1;
        while (a < b) {
            int mid = (a + b + 1) / 2;
            if (xs[mid] <= t) a = mid;
            else b = mid - 1;
        }
        long long p = ys[a] - s * t, d = 1;
        if (xs[a] < t) {
            d = xs[a + 1] - xs[a];
            p = (ys[a] - s * t) * d + (ys[a + 1] - ys[a]) * (t - xs[a]);
        }
        long long u = p < 0 ? -p : p, v = d;
        while (v != 0) {
            long long r = u % v;
            u = v;
            v = r;
        }
        out[j][0] = p / u;
        out[j][1] = d / u;
    }
    free(xs);
    free(ys);
}

int main(void) {
    static int grains[100005][2], days[100005][3];
    static long long out[100005][2];
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d %d", &grains[i][0], &grains[i][1]);
    for (int j = 0; j < q; j++) scanf("%d %d %d", &days[j][0], &days[j][1], &days[j][2]);
    cheapest_mix(n, grains, q, days, out);
    for (int j = 0; j < q; j++) {
        if (out[j][1] == 0) printf("-1\n");
        else printf("%lld %lld\n", out[j][0], out[j][1]);
    }
    return 0;
}
