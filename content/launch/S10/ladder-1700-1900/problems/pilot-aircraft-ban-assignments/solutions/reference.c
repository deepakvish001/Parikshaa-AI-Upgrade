#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define M 998244353LL

/* Adds a path of `length` bans to the polynomial base of size top, keeping at most cap terms, into out. */
static int path(const long long* base, int top, int length, int cap, long long* out) {
    static long long used[2005];
    for (int j = 0; j < cap; j++) {
        out[j] = j < top ? base[j] : 0;
        used[j] = 0;
    }
    for (int step = 0; step < length; step++) {
        if (top < cap) top++;
        for (int j = top - 1; j >= 0; j--) {
            long long both = (out[j] + used[j]) % M;
            used[j] = j > 0 ? out[j - 1] : 0;
            out[j] = both;
        }
    }
    for (int j = 0; j < top; j++) out[j] = (out[j] + used[j]) % M;
    return top;
}

static int root(int* parent, int v) {
    while (parent[v] != v) v = parent[v] = parent[parent[v]];
    return v;
}

/* bans holds pilot and aircraft of each ban, one after the other. */
long long count_assignments(int n, int m, const int* bans) {
    static int parent[4000], edges[4000], nodes[4000];
    static long long ways[2005], skip[2005], take[2005], fact[2005];
    for (int v = 0; v < 2 * n; v++) parent[v] = v;
    for (int i = 0; i < m; i++) {
        int x = root(parent, bans[2 * i] - 1), y = root(parent, n + bans[2 * i + 1] - 1);
        parent[x] = y;
    }
    for (int v = 0; v < 2 * n; v++) nodes[root(parent, v)]++;
    for (int i = 0; i < m; i++) edges[root(parent, bans[2 * i] - 1)]++;
    int top = 1, cap = n + 1;
    ways[0] = 1;
    for (int r = 0; r < 2 * n; r++) {
        int e = edges[r];
        if (e == 0) continue;
        if (e < nodes[r]) {
            top = path(ways, top, e, cap, skip);
            for (int j = 0; j < top; j++) ways[j] = skip[j];
        } else {
            int a = path(ways, top, e - 1, cap, skip);
            int b = path(ways, top, e - 3, cap, take);
            top = a > b + 1 ? a : b + 1;
            if (top > cap) top = cap;
            for (int j = 0; j < top; j++) ways[j] = ((j < a ? skip[j] : 0) + (j > 0 && j - 1 < b ? take[j - 1] : 0)) % M;
        }
    }
    fact[0] = 1;
    for (int i = 1; i <= n; i++) fact[i] = fact[i - 1] * i % M;
    long long total = 0;
    for (int j = 0; j < top; j++) {
        long long term = ways[j] * fact[n - j] % M;
        total = (total + (j % 2 ? M - term : term)) % M;
    }
    return total;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    static int bans[8000];
    for (int i = 0; i < 2 * m; i++) scanf("%d", &bans[i]);
    printf("%lld\n", count_assignments(n, m, bans));
    return 0;
}
