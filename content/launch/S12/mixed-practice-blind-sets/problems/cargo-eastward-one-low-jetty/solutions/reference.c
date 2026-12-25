#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define NONE 1000000000000000000LL

typedef struct {
    int* points;
    int size;
    long long* slope;
    long long* base;
} Lines;

static void make(Lines* t, int room) {
    t->points = (int*)malloc((room + 1) * sizeof(int));
    t->slope = (long long*)malloc((4 * room + 2) * sizeof(long long));
    t->base = (long long*)malloc((4 * room + 2) * sizeof(long long));
    t->size = 0;
    for (int i = 0; i < 4 * room + 2; i++) t->base[i] = NONE;
}

static void add(Lines* t, long long s, long long b) {
    int node = 1, left = 0, right = t->size - 1;
    while (1) {
        if (t->base[node] == NONE) { t->slope[node] = s; t->base[node] = b; return; }
        int mid = (left + right) / 2;
        if (s * t->points[mid] + b < t->slope[node] * t->points[mid] + t->base[node]) {
            long long keep = s; s = t->slope[node]; t->slope[node] = keep;
            keep = b; b = t->base[node]; t->base[node] = keep;
        }
        if (left == right) return;
        if (s * t->points[left] + b < t->slope[node] * t->points[left] + t->base[node]) { node = 2 * node; right = mid; }
        else { node = 2 * node + 1; left = mid + 1; }
    }
}

static long long lowest(const Lines* t, int x) {
    int where = 0, high = t->size;
    while (where < high) {
        int mid = (where + high) / 2;
        if (t->points[mid] < x) where = mid + 1;
        else high = mid;
    }
    int node = 1, left = 0, right = t->size - 1;
    long long best = NONE;
    while (t->base[node] != NONE) {
        long long value = t->slope[node] * x + t->base[node];
        if (value < best) best = value;
        if (left == right) break;
        int mid = (left + right) / 2;
        if (where <= mid) { node = 2 * node; right = mid; }
        else { node = 2 * node + 1; left = mid + 1; }
    }
    return best;
}

static int by_value(const void* x, const void* y) {
    int p = *(const int*)x, q = *(const int*)y;
    return (p > q) - (p < q);
}

/* all arrays are 0-indexed, island 1 first. Return the smallest total cost. */
long long cheapest_cargo(int n, const int* x, const int* h, const int* r, const int* f) {
    int* heights = (int*)malloc(n * sizeof(int));
    memcpy(heights, h, n * sizeof(int));
    qsort(heights, n, sizeof(int), by_value);
    int m = 0;
    for (int i = 0; i < n; i++)
        if (m == 0 || heights[m - 1] != heights[i]) heights[m++] = heights[i];
    int* rank = (int*)malloc(n * sizeof(int));
    int* count = (int*)calloc(m + 1, sizeof(int));
    for (int i = 0; i < n; i++) {
        int* hit = (int*)bsearch(&h[i], heights, m, sizeof(int), by_value);
        rank[i] = (int)(hit - heights) + 1;
    }
    for (int i = 1; i < n; i++)
        for (int at = rank[i]; at > 0; at &= at - 1) count[at]++;
    Lines* clean_tree = (Lines*)malloc((m + 1) * sizeof(Lines));
    Lines* used_tree = (Lines*)malloc((m + 1) * sizeof(Lines));
    for (int at = 1; at <= m; at++) make(&clean_tree[at], count[at]), make(&used_tree[at], count[at]);
    Lines anywhere;
    make(&anywhere, n - 1);
    for (int i = 1; i < n; i++) {
        for (int at = rank[i]; at > 0; at &= at - 1) {
            clean_tree[at].points[clean_tree[at].size++] = x[i];
            used_tree[at].points[used_tree[at].size++] = x[i];
        }
        anywhere.points[anywhere.size++] = x[i];
    }
    long long clean = 0, used = NONE;
    for (int i = 0; i < n; i++) {
        if (i > 0) {
            clean = used = NONE;
            for (int at = rank[i]; at > 0; at &= at - 1) {
                long long value = lowest(&clean_tree[at], x[i]);
                if (value < clean) clean = value;
                value = lowest(&used_tree[at], x[i]);
                if (value < used) used = value;
            }
            long long jump = lowest(&anywhere, x[i]);
            used = (jump < used ? jump : used) + f[i];
            clean = clean < NONE ? clean + f[i] : NONE;
        }
        if (i == n - 1) break;
        for (int at = rank[i]; at <= m; at += at & -at) {
            if (clean_tree[at].size == 0) continue;
            if (clean < NONE) add(&clean_tree[at], r[i], clean - (long long)r[i] * x[i]);
            if (used < NONE) add(&used_tree[at], r[i], used - (long long)r[i] * x[i]);
        }
        if (clean < NONE) add(&anywhere, r[i], clean - (long long)r[i] * x[i]);
    }
    return clean < used ? clean : used;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* all = (int*)malloc(4 * n * sizeof(int));
    for (int i = 0; i < 4 * n; i++) if (scanf("%d", &all[i]) != 1) return 0;
    printf("%lld\n", cheapest_cargo(n, all, all + n, all + 2 * n, all + 3 * n));
    return 0;
}
