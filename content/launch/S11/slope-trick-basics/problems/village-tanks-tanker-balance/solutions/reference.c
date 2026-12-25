#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* A binary heap of (key, weight); the smallest key is on top. */
typedef struct {
    long long key, w;
} Point;

static void push(Point* h, int* size, long long key, long long w) {
    int at = (*size)++;
    while (at > 0 && h[(at - 1) / 2].key > key) {
        h[at] = h[(at - 1) / 2];
        at = (at - 1) / 2;
    }
    h[at].key = key;
    h[at].w = w;
}

static void drop_top(Point* h, int* size) {
    Point last = h[--*size];
    int p = 0;
    while (2 * p + 1 < *size) {
        int c = 2 * p + 1;
        if (c + 1 < *size && h[c + 1].key < h[c].key) c++;
        if (h[c].key >= last.key) break;
        h[p] = h[c];
        p = c;
    }
    h[p] = last;
}

long long tanker_cost(int n, const int* lo, const int* hi, const int* g) {
    long long low = 0, high = 0;
    for (int i = 0; i < n; i++) {
        low += lo[i];
        high += hi[i];
    }
    if (low > 0 || high < 0) return -1;
    long long huge = 1000000000000LL;
    Point* left = (Point*)malloc((6 * n + 8) * sizeof(Point));
    Point* right = (Point*)malloc((6 * n + 8) * sizeof(Point));
    int ls = 0, rs = 0;
    /* the left heap stores minus the point, so its top is the largest point */
    push(left, &ls, 0, huge);
    push(right, &rs, 0, huge);
    long long al = 0, ar = 0, best = 0;
    for (int i = 0; i < n - 1; i++) {
        al += lo[i];
        ar += hi[i];
        long long road = g[i];
        push(left, &ls, al, road);
        while (road > 0) {
            long long x = al - left[0].key;
            long long take = left[0].w < road ? left[0].w : road;
            best += take * x;
            road -= take;
            left[0].w -= take;
            if (left[0].w == 0) drop_top(left, &ls);
            push(right, &rs, x - ar, take);
        }
        road = g[i];
        push(right, &rs, -ar, road);
        while (road > 0) {
            long long x = right[0].key + ar;
            long long take = right[0].w < road ? right[0].w : road;
            best -= take * x;
            road -= take;
            right[0].w -= take;
            if (right[0].w == 0) drop_top(right, &rs);
            push(left, &ls, al - x, take);
        }
    }
    al += lo[n - 1];
    ar += hi[n - 1];
    for (int j = 0; j < ls; j++)
        if (al - left[j].key > 0) best += left[j].w * (al - left[j].key);
    for (int j = 0; j < rs; j++)
        if (right[j].key + ar < 0) best -= right[j].w * (right[j].key + ar);
    free(left);
    free(right);
    return best;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* lo = (int*)calloc(n, sizeof(int));
    int* hi = (int*)calloc(n, sizeof(int));
    int* g = (int*)calloc(n, sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &lo[i]);
    for (int i = 0; i < n; i++) scanf("%d", &hi[i]);
    for (int i = 0; i < n - 1; i++) scanf("%d", &g[i]);
    printf("%lld\n", tanker_cost(n, lo, hi, g));
    return 0;
}
