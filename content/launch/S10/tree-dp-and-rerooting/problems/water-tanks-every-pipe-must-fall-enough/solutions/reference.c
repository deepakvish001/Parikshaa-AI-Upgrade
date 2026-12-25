#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long* key;
static int *size_of, *left_of, *right_of, *rank_of;

/* leftist max-heap: the result has the largest key on top */
static int join(int x, int y) {
    if (!x) return y;
    if (!y) return x;
    if (key[x] < key[y]) {
        int t = x;
        x = y;
        y = t;
    }
    right_of[x] = join(right_of[x], y);
    if (rank_of[left_of[x]] < rank_of[right_of[x]]) {
        int t = left_of[x];
        left_of[x] = right_of[x];
        right_of[x] = t;
    }
    rank_of[x] = rank_of[right_of[x]] + 1;
    return x;
}

/* parent[i] and drop[i] are for tank i + 2; a[i] and w[i] for tank i + 1. */
long long tank_cost(int n, const int* a, const int* w, const int* parent, const int* drop) {
    long long* deep = calloc(n + 1, sizeof(long long));
    for (int i = 2; i <= n; i++) deep[i] = deep[parent[i - 2]] + drop[i - 2];
    key = calloc(n + 1, sizeof(long long));
    size_of = calloc(n + 1, sizeof(int));
    left_of = calloc(n + 1, sizeof(int));
    right_of = calloc(n + 1, sizeof(int));
    rank_of = calloc(n + 1, sizeof(int));
    int* top = calloc(n + 1, sizeof(int));
    long long total = 0;
    for (int v = n; v >= 1; v--) {
        long long height = a[v - 1] + deep[v];
        key[v] = height;
        size_of[v] = 2 * w[v - 1];
        rank_of[v] = 1;
        int heap = join(top[v], v);
        int need = w[v - 1];
        while (need) {
            int take = need < size_of[heap] ? need : size_of[heap];
            total += take * (key[heap] - height);
            need -= take;
            size_of[heap] -= take;
            if (!size_of[heap]) heap = join(left_of[heap], right_of[heap]);
        }
        if (v > 1) {
            int p = parent[v - 2];
            top[p] = join(top[p], heap);
        }
    }
    free(deep);
    free(key);
    free(size_of);
    free(left_of);
    free(right_of);
    free(rank_of);
    free(top);
    return total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* a = malloc(n * sizeof(int));
    int* w = malloc(n * sizeof(int));
    int* parent = malloc(n * sizeof(int));
    int* drop = malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int i = 0; i < n; i++) scanf("%d", &w[i]);
    for (int i = 0; i < n - 1; i++) scanf("%d", &parent[i]);
    for (int i = 0; i < n - 1; i++) scanf("%d", &drop[i]);
    printf("%lld\n", tank_cost(n, a, w, parent, drop));
    free(a);
    free(w);
    free(parent);
    free(drop);
    return 0;
}
