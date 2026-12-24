#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long price;
    int i, j, left, right;
} Trip;

static void push(Trip* h, int* n, Trip x) {
    int i = (*n)++;
    while (i > 0 && h[(i - 1) / 2].price > x.price) {
        h[i] = h[(i - 1) / 2];
        i = (i - 1) / 2;
    }
    h[i] = x;
}

static Trip pop(Trip* h, int* n) {
    Trip top = h[0], last = h[--(*n)];
    int i = 0;
    while (2 * i + 1 < *n) {
        int c = 2 * i + 1;
        if (c + 1 < *n && h[c + 1].price < h[c].price) c++;
        if (h[c].price >= last.price) break;
        h[i] = h[c];
        i = c;
    }
    h[i] = last;
    return top;
}

static void offer(Trip* heap, int* size, int** table, const long long* a, const long long* b, int i, int left,
                  int right) {
    if (left > right) return;
    int level = 31 - __builtin_clz(right - left + 1);
    int x = table[level][left], y = table[level][right - (1 << level) + 1];
    int j = b[x] <= b[y] ? x : y;
    Trip t = {a[i] + b[j], i, j, left, right};
    push(heap, size, t);
}
/* Writes the prices into out and returns how many there are. */
int cheapest_trips(int n, int K, int lo, int hi, const long long* a, const long long* b, long long* out) {
    int* table[17];
    table[0] = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) table[0][i] = i;
    for (int level = 1; (1 << level) <= n; level++) {
        int half = 1 << (level - 1);
        table[level] = (int*)malloc((n - 2 * half + 1) * sizeof(int));
        for (int i = 0; i + 2 * half <= n; i++) {
            int x = table[level - 1][i], y = table[level - 1][i + half];
            table[level][i] = b[x] <= b[y] ? x : y;
        }
    }
    Trip* heap = (Trip*)malloc((n + 2 * K + 2) * sizeof(Trip));
    int size = 0, count_out = 0;
    for (int i = 0; i < n; i++) offer(heap, &size, table, a, b, i, i + lo, i + hi < n - 1 ? i + hi : n - 1);
    while (size > 0 && count_out < K) {
        Trip top = pop(heap, &size);
        out[count_out++] = top.price;
        offer(heap, &size, table, a, b, top.i, top.left, top.j - 1);
        offer(heap, &size, table, a, b, top.i, top.j + 1, top.right);
    }
    if (count_out == 0) out[count_out++] = -1;
    free(heap);
    return count_out;
}

int main(void) {
    int n, K, lo, hi;
    if (scanf("%d %d %d %d", &n, &K, &lo, &hi) != 4) return 0;
    long long* a = (long long*)malloc(n * sizeof(long long));
    long long* b = (long long*)malloc(n * sizeof(long long));
    long long* out = (long long*)calloc(K + 1, sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    for (int i = 0; i < n; i++) scanf("%lld", &b[i]);
    int total = cheapest_trips(n, K, lo, hi, a, b, out);
    for (int i = 0; i < total; i++) printf("%lld%c", out[i], i + 1 < total ? ' ' : '\n');
    return 0;
}
