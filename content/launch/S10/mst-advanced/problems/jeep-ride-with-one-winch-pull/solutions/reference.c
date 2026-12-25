#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int dsu[15005], headOf[15005], tailOf[15005], nxtOf[15005], afterW[15005];
static int table[16][15005], length_of[16], levels, base_size;
static int* node_list[40000];
static int node_size[40000];
static int root(int t) {
    while (dsu[t] != t) t = dsu[t] = dsu[dsu[t]];
    return t;
}
static void join(int p, int r, int weight) {
    afterW[tailOf[p]] = weight;
    nxtOf[tailOf[p]] = headOf[r];
    tailOf[p] = tailOf[r];
    dsu[r] = p;
}
static int by_key(const void* p, const void* q) {
    long long a = *(const long long*)p, b = *(const long long*)q;
    return (a > b) - (a < b);
}
static int by_int(const void* p, const void* q) {
    int a = *(const int*)p, b = *(const int*)q;
    return (a > b) - (a < b);
}
static void block(int p, int s, int* left_out, int* right_out) {
    int left = p, right = p;
    for (int k = levels - 1; k >= 0; k--) {
        int size = 1 << k;
        if (left >= size && table[k][left - size] <= s) left -= size;
        if (right < length_of[k] && table[k][right] <= s) right += size;
    }
    *left_out = left;
    *right_out = right;
}
static int hit(int k, int l2, int r2) {
    int lo = 0, hi = node_size[k];
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (node_list[k][mid] < l2) lo = mid + 1;
        else hi = mid;
    }
    return lo < node_size[k] && node_list[k][lo] <= r2;
}
static int possible(int pa, int pb, int s) {
    int l1, r1, l2, r2;
    block(pa, s, &l1, &r1);
    if (l1 <= pb && pb <= r1) return 1;
    block(pb, s, &l2, &r2);
    for (int lo = l1 + base_size, hi = r1 + base_size + 1; lo < hi; lo >>= 1, hi >>= 1) {
        if (lo & 1) {
            if (hit(lo, l2, r2)) return 1;
            lo++;
        }
        if (hi & 1) {
            if (hit(--hi, l2, r2)) return 1;
        }
    }
    return 0;
}
/* Write the smallest engine strength of every trip into out, -1 when impossible. */
void winch_strength(int n, int m, int q, const int* u, const int* v, const int* w, const int* a, const int* b, int* out) {
    static long long roads[30005];
    static int pos[15005], order[15005], used[40000];
    for (int t = 0; t <= n; t++) {
        dsu[t] = headOf[t] = tailOf[t] = t;
        nxtOf[t] = 0;
        afterW[t] = 2000000000;
    }
    for (int i = 0; i < m; i++) roads[i] = (long long)w[i] * 100000 + i;
    qsort(roads, m, sizeof(long long), by_key);
    for (int j = 0; j < m; j++) {
        int i = (int)(roads[j] % 100000);
        int p = root(u[i]), r = root(v[i]);
        if (p != r) join(p, r, w[i]);
    }
    int first = root(1);
    for (int t = 1; t <= n; t++)
        if (root(t) == t && t != first) join(first, t, 2000000000);
    int count = 0;
    for (int t = headOf[first]; t; t = nxtOf[t]) {
        pos[t] = count;
        order[count++] = t;
    }
    levels = 1;
    length_of[0] = n - 1;
    for (int i = 0; i + 1 < n; i++) table[0][i] = afterW[order[i]];
    for (int step = 1; 2 * step <= n - 1; step *= 2) {
        length_of[levels] = length_of[levels - 1] - step;
        for (int i = 0; i < length_of[levels]; i++) {
            int l = table[levels - 1][i], r = table[levels - 1][i + step];
            table[levels][i] = l > r ? l : r;
        }
        levels++;
    }
    base_size = 1;
    while (base_size < n) base_size *= 2;
    for (int k = 0; k < 2 * base_size; k++) node_size[k] = used[k] = 0;
    for (int i = 0; i < m; i++) {
        node_size[base_size + pos[u[i]]]++;
        node_size[base_size + pos[v[i]]]++;
    }
    for (int k = base_size - 1; k > 0; k--) node_size[k] = node_size[2 * k] + node_size[2 * k + 1];
    for (int k = 1; k < 2 * base_size; k++) node_list[k] = (int*)malloc((node_size[k] + 1) * sizeof(int));
    for (int i = 0; i < m; i++) {
        int x = base_size + pos[u[i]], y = base_size + pos[v[i]];
        node_list[x][used[x]++] = pos[v[i]];
        node_list[y][used[y]++] = pos[u[i]];
    }
    for (int k = 2 * base_size - 1; k > 0; k--) {
        if (k < base_size) {
            memcpy(node_list[k], node_list[2 * k], node_size[2 * k] * sizeof(int));
            memcpy(node_list[k] + node_size[2 * k], node_list[2 * k + 1], node_size[2 * k + 1] * sizeof(int));
        }
        qsort(node_list[k], node_size[k], sizeof(int), by_int);
    }
    for (int j = 0; j < q; j++) {
        int pa = pos[a[j]], pb = pos[b[j]], answer = -1;
        if (possible(pa, pb, 0))
            answer = 0;
        else if (m && possible(pa, pb, (int)(roads[m - 1] / 100000))) {
            int lo = 0, hi = m - 1;
            while (lo < hi) {
                int mid = (lo + hi) / 2;
                if (possible(pa, pb, (int)(roads[mid] / 100000))) hi = mid;
                else lo = mid + 1;
            }
            answer = (int)(roads[lo] / 100000);
        }
        out[j] = answer;
    }
}

int main(void) {
    static int u[30005], v[30005], w[30005], a[10005], b[10005], out[10005];
    int n, m, q;
    if (scanf("%d %d %d", &n, &m, &q) != 3) return 0;
    for (int i = 0; i < m; i++) scanf("%d %d %d", &u[i], &v[i], &w[i]);
    for (int j = 0; j < q; j++) scanf("%d %d", &a[j], &b[j]);
    winch_strength(n, m, q, u, v, w, a, b, out);
    for (int j = 0; j < q; j++) printf("%d\n", out[j]);
    return 0;
}
