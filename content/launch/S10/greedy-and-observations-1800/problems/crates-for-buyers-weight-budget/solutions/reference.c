#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int key, value;
} Pair;

static int by_key_down(const void* x, const void* y) {
    int a = ((const Pair*)x)->key, b = ((const Pair*)y)->key;
    return a < b ? 1 : a > b ? -1 : 0;
}

static int by_value_up(const void* x, const void* y) {
    int a = ((const Pair*)x)->value, b = ((const Pair*)y)->value;
    return a > b ? 1 : a < b ? -1 : 0;
}

int max_served(int n, int m, const int* w, const int* p, const int* need, const int* money) {
    Pair* order = (Pair*)malloc(n * sizeof(Pair));
    Pair* buyers = (Pair*)malloc(m * sizeof(Pair));
    int* prices = (int*)malloc(n * sizeof(int));
    int* spot = (int*)malloc(n * sizeof(int));
    int* tree = (int*)calloc(n + 1, sizeof(int));
    for (int i = 0; i < n; i++) order[i] = (Pair){i, p[i]};
    qsort(order, n, sizeof(Pair), by_value_up);
    for (int r = 0; r < n; r++) {
        prices[r] = order[r].value;
        spot[order[r].key] = r + 1;
    }
    for (int i = 0; i < n; i++) order[i] = (Pair){w[i], i};
    qsort(order, n, sizeof(Pair), by_key_down);
    for (int j = 0; j < m; j++) buyers[j] = (Pair){need[j], money[j]};
    qsort(buyers, m, sizeof(Pair), by_key_down);
    int step = 1;
    while (step <= n) step *= 2;
    int added = 0, served = 0;
    for (int j = 0; j < m; j++) {
        while (added < n && order[added].key >= buyers[j].key) {
            for (int at = spot[order[added].value]; at <= n; at += at & -at) tree[at]++;
            added++;
        }
        int lo = 0, hi = n;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (prices[mid] <= buyers[j].value) lo = mid + 1;
            else hi = mid;
        }
        int count = 0;
        for (int at = lo; at; at &= at - 1) count += tree[at];
        if (count == 0) continue;
        int pos = 0;
        for (int jump = step; jump; jump /= 2)
            if (pos + jump <= n && tree[pos + jump] < count) {
                pos += jump;
                count -= tree[pos];
            }
        for (int at = pos + 1; at <= n; at += at & -at) tree[at]--;
        served++;
    }
    free(order);
    free(buyers);
    free(prices);
    free(spot);
    free(tree);
    return served;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* w = (int*)malloc(n * sizeof(int));
    int* p = (int*)malloc(n * sizeof(int));
    int* need = (int*)malloc(m * sizeof(int));
    int* money = (int*)malloc(m * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d", &w[i], &p[i]);
    for (int j = 0; j < m; j++) scanf("%d %d", &need[j], &money[j]);
    printf("%d\n", max_served(n, m, w, p, need, money));
    return 0;
}
