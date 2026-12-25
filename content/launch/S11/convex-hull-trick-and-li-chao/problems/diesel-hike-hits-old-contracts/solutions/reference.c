#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* a, const void* b) {
    long long x = *(const long long*)a, y = *(const long long*)b;
    return x < y ? -1 : x > y;
}

/* Write the answers of the type 3 events into out and return how many there are. */
int cheapest_quotes(int q, const int* kind, const long long* x, const long long* y, long long* out) {
    long long* xs = malloc(q * sizeof(long long));
    int asked = 0, size = 0, count_out = 0;
    for (int i = 0; i < q; i++)
        if (kind[i] == 3) xs[asked++] = x[i];
    qsort(xs, asked, sizeof(long long), by_value);
    for (int i = 0; i < asked; i++)
        if (size == 0 || xs[size - 1] != xs[i]) xs[size++] = xs[i];
    long long* slope = calloc(4 * size + 4, sizeof(long long));
    long long* base = calloc(4 * size + 4, sizeof(long long));
    char* used = calloc(4 * size + 4, 1);
    long long add_rate = 0, add_fee = 0;
    for (int i = 0; i < q; i++) {
        if (kind[i] == 1) {
            long long m = y[i] - add_rate, c = x[i] - add_fee;
            int node = 1, lo = 0, hi = size - 1;
            while (1) {
                if (!used[node]) {
                    used[node] = 1;
                    slope[node] = m;
                    base[node] = c;
                    break;
                }
                int mid = (lo + hi) / 2;
                if (m * xs[mid] + c < slope[node] * xs[mid] + base[node]) {
                    long long t = m;
                    m = slope[node];
                    slope[node] = t;
                    t = c;
                    c = base[node];
                    base[node] = t;
                }
                if (lo == hi) break;
                if (m * xs[lo] + c < slope[node] * xs[lo] + base[node]) {
                    node = 2 * node;
                    hi = mid;
                } else {
                    node = 2 * node + 1;
                    lo = mid + 1;
                }
            }
        } else if (kind[i] == 2) {
            add_rate += x[i];
            add_fee += y[i];
        } else {
            long long h = x[i], best = 0;
            int node = 1, lo = 0, hi = size - 1, found = 0;
            while (used[node]) {
                long long value = slope[node] * h + base[node];
                if (!found || value < best) best = value;
                found = 1;
                if (lo == hi) break;
                int mid = (lo + hi) / 2;
                if (h <= xs[mid]) {
                    node = 2 * node;
                    hi = mid;
                } else {
                    node = 2 * node + 1;
                    lo = mid + 1;
                }
            }
            out[count_out++] = found ? best + add_rate * h + add_fee : -1;
        }
    }
    free(xs);
    free(slope);
    free(base);
    free(used);
    return count_out;
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    int* kind = malloc(q * sizeof(int));
    long long* x = malloc(q * sizeof(long long));
    long long* y = calloc(q, sizeof(long long));
    long long* out = malloc(q * sizeof(long long));
    for (int i = 0; i < q; i++) {
        scanf("%d %lld", &kind[i], &x[i]);
        if (kind[i] != 3) scanf("%lld", &y[i]);
    }
    int n = cheapest_quotes(q, kind, x, y, out);
    for (int i = 0; i < n; i++) printf("%lld\n", out[i]);
    free(kind);
    free(x);
    free(y);
    free(out);
    return 0;
}
