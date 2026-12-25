#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int key_[25005], lf[25005], rg[25005], rk[25005];
static long long cnt[25005];

static int meld(int x, int y) {
    if (!x) return y;
    if (!y) return x;
    if (key_[y] > key_[x]) { int t = x; x = y; y = t; }
    rg[x] = meld(rg[x], y);
    if (rk[lf[x]] < rk[rg[x]]) { int t = lf[x]; lf[x] = rg[x]; rg[x] = t; }
    rk[x] = rk[rg[x]] + 1;
    return x;
}

/* arrays are indexed 1..n. Returns the number of letters sorted. */
long long most_sorted(int n, const int* parent, const long long* a, const long long* c, const int* k) {
    static int depth[25005], root[25005];
    for (int i = 2; i <= n; i++) depth[i] = depth[parent[i]] + 1;
    long long total = 0;
    for (int u = n; u >= 1; u--) {
        int heap = root[u];
        if (a[u] > 0) {
            key_[u] = depth[u] - k[u] > 0 ? depth[u] - k[u] : 0;
            cnt[u] = a[u];
            rk[u] = 1;
            heap = meld(heap, u);
        }
        long long room = c[u];
        while (heap && room > 0) {
            long long used = room < cnt[heap] ? room : cnt[heap];
            room -= used;
            total += used;
            cnt[heap] -= used;
            if (!cnt[heap]) heap = meld(lf[heap], rg[heap]);
        }
        while (heap && key_[heap] >= depth[u]) heap = meld(lf[heap], rg[heap]);
        if (parent[u]) root[parent[u]] = meld(root[parent[u]], heap);
    }
    return total;
}

int main(void) {
    static int parent[25005], k[25005];
    static long long a[25005], c[25005];
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 1; i <= n; i++) scanf("%d %lld %lld %d", &parent[i], &a[i], &c[i], &k[i]);
    printf("%lld\n", most_sorted(n, parent, a, c, k));
    return 0;
}
