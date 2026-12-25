#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define M 70005
static int head[M], nxt[2 * M], to[2 * M], val[2 * M], sz[M], par[M], order_[M], stk[M], todo[M];
static char removed_[M];
static long long every[M], branch[M], value_[M];

static int by_value(const void* a, const void* b) {
    long long x = *(const long long*)a, y = *(const long long*)b;
    return (x > y) - (x < y);
}

static long long pairs_of(long long* s, int m) {
    qsort(s, m, sizeof(long long), by_value);
    long long found = 0;
    for (int i = 0, j = m - 1; i < j;) {
        if (s[i] + s[j] >= 0) { found += j - i; j--; }
        else i++;
    }
    return found;
}

/* u[i], v[i], w[i] is stretch i, for i = 0..n-2. Returns the number of comfortable pairs. */
long long wide_routes(int n, int T, const int* u, const int* v, const int* w) {
    int edges = 0;
    for (int i = 1; i <= n; i++) { head[i] = -1; removed_[i] = 0; }
    for (int i = 0; i + 1 < n; i++) {
        to[edges] = v[i]; val[edges] = w[i] - T; nxt[edges] = head[u[i]]; head[u[i]] = edges++;
        to[edges] = u[i]; val[edges] = w[i] - T; nxt[edges] = head[v[i]]; head[v[i]] = edges++;
    }
    long long total = 0;
    int left = 1;
    todo[0] = 1;
    while (left > 0) {
        int root = todo[--left];
        par[root] = 0;
        order_[0] = root;
        int whole = 1;
        for (int k = 0; k < whole; k++) {
            int x = order_[k];
            for (int e = head[x]; e >= 0; e = nxt[e]) {
                int y = to[e];
                if (y != par[x] && !removed_[y]) { par[y] = x; order_[whole++] = y; }
            }
        }
        for (int k = 0; k < whole; k++) sz[order_[k]] = 1;
        int centre = 0;
        for (int k = whole - 1; k >= 0; k--) {
            int x = order_[k], heavy = whole - sz[x];
            for (int e = head[x]; e >= 0; e = nxt[e]) {
                int y = to[e];
                if (y != par[x] && !removed_[y] && sz[y] > heavy) heavy = sz[y];
            }
            if (heavy * 2 <= whole) { centre = x; break; }
            sz[par[x]] += sz[x];
        }
        removed_[centre] = 1;
        int all = 1;
        every[0] = 0;
        long long same = 0;
        for (int f = head[centre]; f >= 0; f = nxt[f]) {
            int first = to[f];
            if (removed_[first]) continue;
            int count = 0, top = 1;
            stk[0] = first;
            par[first] = centre;
            value_[first] = val[f];
            while (top > 0) {
                int x = stk[--top];
                branch[count++] = value_[x];
                for (int e = head[x]; e >= 0; e = nxt[e]) {
                    int y = to[e];
                    if (y != par[x] && !removed_[y]) {
                        par[y] = x;
                        value_[y] = value_[x] + val[e];
                        stk[top++] = y;
                    }
                }
            }
            memcpy(every + all, branch, count * sizeof(long long));
            all += count;
            same += pairs_of(branch, count);
            todo[left++] = first;
        }
        total += pairs_of(every, all) - same;
    }
    return total;
}

int main(void) {
    static int u[70005], v[70005], w[70005];
    int n, T;
    if (scanf("%d %d", &n, &T) != 2) return 0;
    for (int i = 0; i + 1 < n; i++) scanf("%d %d %d", &u[i], &v[i], &w[i]);
    printf("%lld\n", wide_routes(n, T, u, v, w));
    return 0;
}
