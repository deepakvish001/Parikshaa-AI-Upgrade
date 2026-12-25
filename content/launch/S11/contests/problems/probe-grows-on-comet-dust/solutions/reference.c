#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { int left, right, cnt; long long tot; } Node;
static Node t[1000000];
static int used = 1, got;
static long long mass;
static int* vals;
static int cmp_int(const void* a, const void* b) {
    int x = *(const int*)a, y = *(const int*)b;
    return (x > y) - (x < y);
}
static int add_node(int old, int lo, int hi, int k, int x) {
    int node = used++;
    t[node] = t[old];
    t[node].cnt++;
    t[node].tot += x;
    if (lo < hi) {
        int mid = (lo + hi) / 2;
        if (k <= mid) t[node].left = add_node(t[old].left, lo, mid, k, x);
        else t[node].right = add_node(t[old].right, mid + 1, hi, k, x);
    }
    return node;
}
static void walk(int u, int v, int lo, int hi) {
    int c = t[v].cnt - t[u].cnt;
    if (c == 0 || vals[lo] > mass) return;
    if (vals[hi] <= mass) {
        mass += t[v].tot - t[u].tot;
        got += c;
        return;
    }
    int mid = (lo + hi) / 2;
    walk(t[u].left, t[v].left, lo, mid);
    walk(t[u].right, t[v].right, mid + 1, hi);
}
/* missions has 3 * q numbers l, r, m. Writes mass[j] and caught[j]. */
void probe_runs(int n, const int* a, int q, const int* missions, long long* out_mass, int* caught) {
    vals = (int*)malloc(n * sizeof(int));
    memcpy(vals, a, n * sizeof(int));
    qsort(vals, n, sizeof(int), cmp_int);
    int m = 0;
    for (int i = 0; i < n; i++)
        if (!m || vals[m - 1] != vals[i]) vals[m++] = vals[i];
    int* roots = (int*)calloc(n + 1, sizeof(int));
    for (int i = 0; i < n; i++) {
        int k = (int)((int*)bsearch(&a[i], vals, m, sizeof(int), cmp_int) - vals);
        roots[i + 1] = add_node(roots[i], 0, m - 1, k, a[i]);
    }
    for (int j = 0; j < q; j++) {
        mass = missions[3 * j + 2];
        got = 0;
        walk(roots[missions[3 * j] - 1], roots[missions[3 * j + 1]], 0, m - 1);
        out_mass[j] = mass;
        caught[j] = got;
    }
    free(roots);
    free(vals);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    int* missions = (int*)malloc(3 * q * sizeof(int));
    long long* out_mass = (long long*)malloc(q * sizeof(long long));
    int* caught = (int*)malloc(q * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int i = 0; i < 3 * q; i++) scanf("%d", &missions[i]);
    probe_runs(n, a, q, missions, out_mass, caught);
    for (int j = 0; j < q; j++) printf("%lld %d\n", out_mass[j], caught[j]);
    free(a); free(missions); free(out_mass); free(caught);
    return 0;
}
