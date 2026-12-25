#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef unsigned long long u64;
static int by_value(const void* x, const void* y) {
    u64 a = *(const u64*)x, b = *(const u64*)y;
    return (a > b) - (a < b);
}
static u64 next_random(void) {
    static u64 s = 987654321;
    u64 z = (s += 0x9E3779B97F4A7C15ULL);
    z = (z ^ (z >> 30)) * 0xBF58476D1CE4E5B9ULL;
    z = (z ^ (z >> 27)) * 0x94D049BB133111EBULL;
    return z ^ (z >> 31);
}
/* Road e joins a[e] and b[e]. Writes one count for every road into out. */
void new_lifelines(int n, int m, const int* a, const int* b, int* out) {
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* at = (int*)malloc((n + 1) * sizeof(int));
    int* nxt = (int*)malloc(2 * m * sizeof(int));
    int* to = (int*)malloc(2 * m * sizeof(int));
    for (int i = 0; i <= n; i++) head[i] = -1;
    for (int e = 0; e < m; e++) {
        to[2 * e] = b[e]; nxt[2 * e] = head[a[e]]; head[a[e]] = 2 * e;
        to[2 * e + 1] = a[e]; nxt[2 * e + 1] = head[b[e]]; head[b[e]] = 2 * e + 1;
    }
    for (int i = 0; i <= n; i++) at[i] = head[i];
    int* tin = (int*)calloc(n + 1, sizeof(int));
    int* parent = (int*)calloc(n + 1, sizeof(int));
    int* via = (int*)calloc(n + 1, sizeof(int));
    int* order = (int*)malloc(n * sizeof(int));
    int* st = (int*)malloc(n * sizeof(int));
    u64* acc = (u64*)calloc(n + 1, sizeof(u64));
    u64* val = (u64*)calloc(m, sizeof(u64));
    u64* sorted = (u64*)malloc(m * sizeof(u64));
    int seen = 0;
    for (int root = 1; root <= n; root++) {
        if (tin[root]) continue;
        order[seen++] = root;
        tin[root] = seen;
        via[root] = -1;
        int depth = 0;
        st[depth++] = root;
        while (depth > 0) {
            int u = st[depth - 1];
            int x = at[u];
            if (x < 0) { depth--; continue; }
            at[u] = nxt[x];
            int v = to[x], e = x / 2;
            if (!tin[v]) {
                order[seen++] = v;
                tin[v] = seen;
                parent[v] = u;
                via[v] = e;
                st[depth++] = v;
            } else if (e != via[u] && tin[v] < tin[u]) {
                val[e] = next_random();
                acc[u] ^= val[e];
                acc[v] ^= val[e];
            }
        }
    }
    for (int i = n - 1; i >= 0; i--) {
        int u = order[i];
        if (parent[u]) {
            val[via[u]] = acc[u];
            acc[parent[u]] ^= acc[u];
        }
    }
    memcpy(sorted, val, m * sizeof(u64));
    qsort(sorted, m, sizeof(u64), by_value);
    for (int i = 0; i < m; i++) {
        int lo = 0, hi = m;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (sorted[mid] < val[i]) lo = mid + 1; else hi = mid;
        }
        int first = lo;
        hi = m;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (sorted[mid] <= val[i]) lo = mid + 1; else hi = mid;
        }
        out[i] = val[i] ? lo - first - 1 : 0;
    }
    free(head); free(at); free(nxt); free(to); free(tin); free(parent); free(via);
    free(order); free(st); free(acc); free(val); free(sorted);
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* a = (int*)malloc(m * sizeof(int));
    int* b = (int*)malloc(m * sizeof(int));
    int* out = (int*)malloc(m * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d", &a[i], &b[i]);
    new_lifelines(n, m, a, b, out);
    for (int i = 0; i < m; i++) printf("%d%c", out[i], i + 1 == m ? '\n' : ' ');
    free(a); free(b); free(out);
    return 0;
}
