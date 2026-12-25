#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long add[70000], low[70000];

static void pull(int v) {
    int f = 2 * v, g = f + 1;
    add[v] = add[f] + add[g];
    low[v] = low[f] + add[g] > low[g] ? low[f] + add[g] : low[g];
}
/* events: q rows of {type, i or l, x or r, y or v}. Writes the type 2 answers into out and returns how many. */
int output_levels(int n, const int* shift, const int* base, int q, const int* events, long long* out) {
    int size = 1, count = 0;
    while (size < n) size *= 2;
    for (int v = 0; v < 2 * size; v++) {
        add[v] = 0;
        low[v] = -1000000000000000000LL;
    }
    for (int i = 0; i < n; i++) {
        add[size + i] = shift[i];
        low[size + i] = base[i];
    }
    for (int v = size - 1; v > 0; v--) pull(v);
    for (int t = 0; t < q; t++) {
        const int* e = events + 4 * t;
        if (e[0] == 1) {
            int v = size + e[1] - 1;
            add[v] = e[2];
            low[v] = e[3];
            for (v /= 2; v > 0; v /= 2) pull(v);
            continue;
        }
        int left[64], right[64], a = 0, b = 0;
        for (int lo = size + e[1] - 1, hi = size + e[2]; lo < hi; lo /= 2, hi /= 2) {
            if (lo & 1) left[a++] = lo++;
            if (hi & 1) right[b++] = --hi;
        }
        while (b > 0) left[a++] = right[--b];
        long long level = e[3];
        for (int k = 0; k < a; k++) {
            int v = left[k];
            level = level + add[v] > low[v] ? level + add[v] : low[v];
        }
        out[count++] = level;
    }
    return count;
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* shift = (int*)malloc(n * sizeof(int));
    int* base = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &shift[i]);
    for (int i = 0; i < n; i++) scanf("%d", &base[i]);
    int* events = (int*)malloc(4 * q * sizeof(int));
    for (int i = 0; i < 4 * q; i++) scanf("%d", &events[i]);
    long long* out = (long long*)malloc(q * sizeof(long long));
    int count = output_levels(n, shift, base, q, events, out);
    for (int i = 0; i < count; i++) printf("%lld\n", out[i]);
    return 0;
}
