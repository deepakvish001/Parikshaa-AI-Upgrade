#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int parentOf[30005];
static int root(int t) {
    while (parentOf[t] != t) t = parentOf[t] = parentOf[parentOf[t]];
    return t;
}
static int by_key(const void* p, const void* q) {
    long long a = *(const long long*)p, b = *(const long long*)q;
    return (a > b) - (a < b);
}
/* a[0] belongs to village 1. Return the smallest total cost, or -1. */
long long cable_cost(int n, int k, const int* a, const int* x, const int* y) {
    static long long keys[30005], best[30005];
    static int order[30005], head[30005], next_edge[80005], to[80005], comp[30005], jump[30005], mark[30005], mate[30005];
    for (int t = 1; t <= n; t++) {
        keys[t - 1] = (long long)a[t - 1] * 100000 + t;
        parentOf[t] = t;
        head[t] = -1;
        mark[t] = 0;
    }
    qsort(keys, n, sizeof(long long), by_key);
    for (int p = 0; p < n; p++) order[p] = (int)(keys[p] % 100000);
    for (int t = 0, e = 0; t < k; t++) {
        to[e] = y[t]; next_edge[e] = head[x[t]]; head[x[t]] = e++;
        to[e] = x[t]; next_edge[e] = head[y[t]]; head[y[t]] = e++;
    }
    long long total = 0;
    int left = n - 1;
    while (left > 0) {
        for (int p = 0; p < n; p++) comp[p] = root(order[p]);
        jump[n - 1] = n;
        for (int p = n - 2; p >= 0; p--) jump[p] = comp[p + 1] != comp[p] ? p + 1 : jump[p + 1];
        for (int g = 0; g <= n; g++) best[g] = -1;
        for (int p = 0; p < n; p++) {
            int t = order[p], g = comp[p];
            for (int e = head[t]; e >= 0; e = next_edge[e]) mark[to[e]] = t;
            int j = 0;
            while (j < n) {
                if (comp[j] == g) j = jump[j];
                else if (mark[order[j]] == t) j++;
                else {
                    long long cost = (long long)a[t - 1] + a[order[j] - 1];
                    if (best[g] < 0 || cost < best[g]) {
                        best[g] = cost;
                        mate[g] = order[j];
                    }
                    break;
                }
            }
            for (int e = head[t]; e >= 0; e = next_edge[e]) mark[to[e]] = 0;
        }
        int joined = 0;
        for (int g = 1; g <= n; g++) {
            if (best[g] < 0) continue;
            int r = root(g), s = root(mate[g]);
            if (r != s) {
                parentOf[r] = s;
                total += best[g];
                left--;
                joined = 1;
            }
        }
        if (!joined) return -1;
    }
    return total;
}

int main(void) {
    static int a[30005], x[40005], y[40005];
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int i = 0; i < k; i++) scanf("%d %d", &x[i], &y[i]);
    printf("%lld\n", cable_cost(n, k, a, x, y));
    return 0;
}
