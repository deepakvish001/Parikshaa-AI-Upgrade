#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int value_[40005], chain[41000], len_[40005], width, top, stops, total_n;

static void rebuild(int k) {
    int best = 0, size = 0;
    for (int i = k * width; i < total_n && i < (k + 1) * width; i++) {
        if (value_[i] > best) {
            best = value_[i];
            chain[k * width + size++] = best;
        }
    }
    len_[k] = size;
}

static void scan(int from, int to) {
    for (int i = from; i < to; i++) {
        if (value_[i] > top) {
            top = value_[i];
            stops++;
        }
    }
}

/* Writes the stops of each walk into out and returns how many walks there were. */
int count_stops(int n, const int* value, int q, const int* type, const int* a, const int* b, int* out) {
    int got = 0;
    total_n = n;
    width = 1;
    while (width * width <= n) width++;
    int blocks = (n - 1) / width + 1;
    memcpy(value_, value, n * sizeof(int));
    for (int k = 0; k < blocks; k++) rebuild(k);
    for (int e = 0; e < q; e++) {
        if (type[e] == 1) {
            int x = a[e] - 1;
            value_[x] = b[e];
            rebuild(x / width);
        } else {
            int low = a[e] - 1, high = b[e] - 1;
            int first = low / width, last = high / width;
            top = 0;
            stops = 0;
            scan(low, first == last ? high + 1 : (first + 1) * width);
            if (first != last) {
                for (int k = first + 1; k < last; k++) {
                    int from = k * width, to = from + len_[k];
                    if (chain[to - 1] > top) {
                        int lo = from, hi = to;
                        while (lo < hi) {
                            int mid = (lo + hi) / 2;
                            if (chain[mid] > top) hi = mid;
                            else lo = mid + 1;
                        }
                        stops += to - lo;
                        top = chain[to - 1];
                    }
                }
                scan(last * width, high + 1);
            }
            out[got++] = stops;
        }
    }
    return got;
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* value = (int*)malloc(n * sizeof(int));
    int* type = (int*)malloc(q * sizeof(int));
    int* a = (int*)malloc(q * sizeof(int));
    int* b = (int*)malloc(q * sizeof(int));
    int* out = (int*)malloc(q * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &value[i]);
    for (int i = 0; i < q; i++) scanf("%d %d %d", &type[i], &a[i], &b[i]);
    int got = count_stops(n, value, q, type, a, b, out);
    for (int i = 0; i < got; i++) printf("%d\n", out[i]);
    return 0;
}
