#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int parentOf[15005];
static int root(int x) {
    while (parentOf[x] != x) x = parentOf[x] = parentOf[parentOf[x]];
    return x;
}
static int by_key(const void* p, const void* q) {
    long long a = *(const long long*)p, b = *(const long long*)q;
    return (a > b) - (a < b);
}
/* s[0] and c[0] belong to village 1. Return the smallest total cost. */
long long depot_cost(int n, int m, const int* s, const int* c, const int* u, const int* v, const int* w) {
    static int low[15005], done[15005];
    static long long roads[25005], demand[15005];
    for (int j = 1; j <= n; j++) {
        parentOf[j] = j;
        low[j] = c[j - 1];
        done[j] = 0;
        demand[j - 1] = (long long)s[j - 1] * 100000 + j;
    }
    for (int i = 0; i < m; i++) roads[i] = (long long)w[i] * 100000 + i;
    qsort(roads, m, sizeof(long long), by_key);
    qsort(demand, n, sizeof(long long), by_key);
    long long total = 0;
    int e = 0;
    for (int k = 0; k < n; k++) {
        int j = (int)(demand[k] % 100000);
        long long limit = demand[k] / 100000;
        while (e < m && roads[e] / 100000 <= limit) {
            int i = (int)(roads[e++] % 100000);
            int a = root(u[i]), b = root(v[i]);
            if (a != b) {
                parentOf[b] = a;
                if (low[b] < low[a]) low[a] = low[b];
                done[a] |= done[b];
            }
        }
        int r = root(j);
        if (!done[r]) {
            done[r] = 1;
            total += low[r];
        }
    }
    return total;
}

int main(void) {
    static int s[15005], c[15005], u[25005], v[25005], w[25005];
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int j = 0; j < n; j++) scanf("%d", &s[j]);
    for (int j = 0; j < n; j++) scanf("%d", &c[j]);
    for (int i = 0; i < m; i++) scanf("%d %d %d", &u[i], &v[i], &w[i]);
    printf("%lld\n", depot_cost(n, m, s, c, u, v, w));
    return 0;
}
