#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { long long key; int id; } Item;

static int by_key(const void* a, const void* b) {
    long long u = ((const Item*)a)->key, v = ((const Item*)b)->key;
    return (u > v) - (u < v);
}

/* Writes the smallest cost of farmer j into out[j]. */
void hire_costs(int n, int q, const long long* x, const long long* fee, const long long* rate,
                const long long* p, const long long* h, long long* out) {
    const long long big = 4000000000000000000LL;
    long long* points = malloc(q * sizeof *points);
    long long* slope = malloc(4 * q * sizeof *slope);
    long long* base = malloc(4 * q * sizeof *base);
    Item* tractors = malloc(n * sizeof *tractors);
    Item* farmers = malloc(q * sizeof *farmers);
    Item* sorted = malloc(q * sizeof *sorted);
    for (int j = 0; j < q; j++) out[j] = big;
    for (long long side = 1; side >= -1; side -= 2) {
        for (int j = 0; j < q; j++) {
            sorted[j].key = h[j] + side * p[j];
            farmers[j].key = side * p[j];
            farmers[j].id = j;
        }
        for (int i = 0; i < n; i++) {
            tractors[i].key = side * x[i];
            tractors[i].id = i;
        }
        qsort(sorted, q, sizeof *sorted, by_key);
        qsort(farmers, q, sizeof *farmers, by_key);
        qsort(tractors, n, sizeof *tractors, by_key);
        int size = 0;
        for (int j = 0; j < q; j++)
            if (size == 0 || sorted[j].key != points[size - 1]) points[size++] = sorted[j].key;
        for (int i = 0; i < 4 * size; i++) {
            slope[i] = 0;
            base[i] = big;
        }
        int k = 0;
        for (int f = 0; f < q; f++) {
            int j = farmers[f].id;
            while (k < n && tractors[k].key <= farmers[f].key) {
                int i = tractors[k++].id;
                long long m = rate[i], b = fee[i] - rate[i] * side * x[i];
                int node = 1, lo = 0, hi = size - 1;
                while (1) {
                    int mid = (lo + hi) / 2;
                    if (m * points[mid] + b < slope[node] * points[mid] + base[node]) {
                        long long t = m; m = slope[node]; slope[node] = t;
                        t = b; b = base[node]; base[node] = t;
                    }
                    if (lo == hi) break;
                    if (m * points[lo] + b < slope[node] * points[lo] + base[node]) {
                        node = 2 * node;
                        hi = mid;
                    } else {
                        node = 2 * node + 1;
                        lo = mid + 1;
                    }
                }
            }
            long long t = h[j] + side * p[j];
            int node = 1, lo = 0, hi = size - 1;
            long long value = big;
            while (1) {
                long long here = slope[node] * t + base[node];
                if (here < value) value = here;
                if (lo == hi) break;
                int mid = (lo + hi) / 2;
                if (t <= points[mid]) {
                    node = 2 * node;
                    hi = mid;
                } else {
                    node = 2 * node + 1;
                    lo = mid + 1;
                }
            }
            if (value < out[j]) out[j] = value;
        }
    }
    free(points); free(slope); free(base); free(tractors); free(farmers); free(sorted);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    long long* x = malloc(n * sizeof *x);
    long long* fee = malloc(n * sizeof *fee);
    long long* rate = malloc(n * sizeof *rate);
    long long* p = malloc(q * sizeof *p);
    long long* h = malloc(q * sizeof *h);
    long long* out = malloc(q * sizeof *out);
    for (int i = 0; i < n; i++) scanf("%lld %lld %lld", &x[i], &fee[i], &rate[i]);
    for (int j = 0; j < q; j++) scanf("%lld %lld", &p[j], &h[j]);
    hire_costs(n, q, x, fee, rate, p, h, out);
    for (int j = 0; j < q; j++) printf("%lld ", out[j]);
    printf("\n");
    return 0;
}
