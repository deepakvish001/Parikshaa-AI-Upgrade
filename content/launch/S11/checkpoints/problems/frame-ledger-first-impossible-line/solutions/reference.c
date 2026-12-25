#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int par[200005], sgn[200005], sz[200005];
static long long off[200005], low[200005], high[200005];

static int root_of(int x) {
    if (par[x] == x) return x;
    int p = par[x], root = root_of(p);
    if (p != root) {
        off[x] += sgn[x] * off[p];
        sgn[x] *= sgn[p];
        par[x] = root;
    }
    return root;
}

/* line i is lines[3*i] = u, lines[3*i+1] = v, lines[3*i+2] = t */
int first_bad_line(int n, int m, const long long* lines) {
    for (int i = 0; i <= n; i++) {
        par[i] = i;
        sgn[i] = 1;
        sz[i] = 1;
        off[i] = 0;
        low[i] = 0;
        high[i] = 4000000000000000LL;
    }
    for (int i = 0; i < m; i++) {
        int u = (int)lines[3 * i], v = (int)lines[3 * i + 1];
        int ru = root_of(u), rv = root_of(v);
        int a = sgn[u], c = sgn[v];
        long long rest = lines[3 * i + 2] - off[u] - off[v];
        if (ru == rv) {
            if (a + c == 0) {
                if (rest != 0) return i + 1;
            } else {
                if (rest % 2 != 0) return i + 1;
                long long z = rest / (a + c);
                if (z < low[ru] || z > high[ru]) return i + 1;
                low[ru] = high[ru] = z;
            }
            continue;
        }
        int s = -a * c;
        long long d = c * rest;
        long long lo = s == 1 ? low[rv] - d : d - high[rv];
        long long hi = s == 1 ? high[rv] - d : d - low[rv];
        if (low[ru] > lo) lo = low[ru];
        if (high[ru] < hi) hi = high[ru];
        if (lo > hi) return i + 1;
        if (sz[ru] >= sz[rv]) {
            par[rv] = ru;
            sgn[rv] = s;
            off[rv] = d;
            low[ru] = lo;
            high[ru] = hi;
            sz[ru] += sz[rv];
        } else {
            par[ru] = rv;
            sgn[ru] = s;
            off[ru] = -s * d;
            low[rv] = s == 1 ? lo + d : d - hi;
            high[rv] = s == 1 ? hi + d : d - lo;
            sz[rv] += sz[ru];
        }
    }
    return 0;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    long long* lines = (long long*)malloc(3 * (size_t)m * sizeof(long long));
    for (int i = 0; i < 3 * m; i++) scanf("%lld", &lines[i]);
    printf("%d\n", first_bad_line(n, m, lines));
    free(lines);
    return 0;
}
