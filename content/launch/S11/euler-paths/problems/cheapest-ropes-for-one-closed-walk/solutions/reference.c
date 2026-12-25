#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int parent_[30000];
static int root(int a) {
    while (parent_[a] != a) a = parent_[a] = parent_[parent_[a]];
    return a;
}
typedef struct { int length, a, b; } Link;
static int shorter(const void* p, const void* q) {
    return ((const Link*)p)->length - ((const Link*)q)->length;
}

/* x: positions of the n posts, increasing. Rope i joins u[i] and v[i], posts from 1. */
long long cheapest_ropes(int n, const int* x, int m, const int* u, const int* v) {
    static int degree[30000];
    static Link links[30000];
    for (int i = 0; i < n; i++) parent_[i] = i;
    for (int i = 0; i < m; i++) {
        degree[u[i] - 1]++;
        degree[v[i] - 1]++;
        int a = root(u[i] - 1);
        parent_[a] = root(v[i] - 1);
    }
    long long total = 0;
    int crossing = 0;
    for (int i = 0; i + 1 < n; i++) {
        crossing ^= degree[i] & 1;
        if (crossing) {
            total += x[i + 1] - x[i];
            int a = root(i);
            parent_[a] = root(i + 1);
        }
    }
    int count_ = 0, last = -1;
    for (int i = 0; i < n; i++) {
        if (!degree[i]) continue;
        if (last >= 0) {
            links[count_].length = x[i] - x[last];
            links[count_].a = last;
            links[count_++].b = i;
        }
        last = i;
    }
    qsort(links, count_, sizeof(Link), shorter);
    for (int i = 0; i < count_; i++) {
        int ra = root(links[i].a), rb = root(links[i].b);
        if (ra != rb) {
            parent_[ra] = rb;
            total += 2LL * links[i].length;
        }
    }
    return total;
}

int main(void) {
    static int x[30000], u[30000], v[30000];
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &x[i]);
    for (int i = 0; i < m; i++) scanf("%d %d", &u[i], &v[i]);
    printf("%lld\n", cheapest_ropes(n, x, m, u, v));
    return 0;
}
