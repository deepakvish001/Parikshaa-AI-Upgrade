#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int dsu[15005], headOf[15005], tailOf[15005], nxtOf[15005], afterW[15005];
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
/* a, u, v, w, type, x, y start at index 0; villages are 1..n.
   Write the answers of the type 2 events into out and return how many there are. */
int collect_wood(int n, int m, int q, const int* a, const int* u, const int* v, const int* w, const int* type,
                 const int* x, const int* y, long long* out) {
    static long long roads[20005], stock[15005];
    static int pos[15005], order[15005], table[16][15005], length[16], full[15005];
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
    int size = 0;
    for (int t = headOf[first]; t; t = nxtOf[t]) {
        pos[t] = size;
        order[size++] = t;
    }
    int levels = 1;
    length[0] = n - 1;
    for (int i = 0; i + 1 < n; i++) table[0][i] = afterW[order[i]];
    for (int step = 1; 2 * step <= n - 1; step *= 2) {
        length[levels] = length[levels - 1] - step;
        for (int i = 0; i < length[levels]; i++) {
            int l = table[levels - 1][i], r = table[levels - 1][i + step];
            table[levels][i] = l > r ? l : r;
        }
        levels++;
    }
    int count_full = 0, count_out = 0;
    for (int i = 0; i < n; i++) {
        stock[i] = a[order[i] - 1];
        if (stock[i]) full[count_full++] = i;
    }
    for (int i = 0; i < q; i++) {
        int p = pos[x[i]];
        int left = p, right = p, power = y[i];
        if (type[i] == 2) {
            for (int k = levels - 1; k >= 0; k--) {
                int step = 1 << k;
                if (left >= step && table[k][left - step] <= power) left -= step;
                if (right < length[k] && table[k][right] <= power) right += step;
            }
        }
        int lo = 0, hi = count_full;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (full[mid] < left) lo = mid + 1;
            else hi = mid;
        }
        if (type[i] == 1) {
            if (stock[p] == 0) {
                memmove(full + lo + 1, full + lo, (count_full - lo) * sizeof(int));
                full[lo] = p;
                count_full++;
            }
            stock[p] += y[i];
            continue;
        }
        long long total = 0;
        int end = lo;
        while (end < count_full && full[end] <= right) {
            total += stock[full[end]];
            stock[full[end]] = 0;
            end++;
        }
        memmove(full + lo, full + end, (count_full - end) * sizeof(int));
        count_full -= end - lo;
        out[count_out++] = total;
    }
    return count_out;
}

int main(void) {
    static int a[15005], u[20005], v[20005], w[20005], type[15005], x[15005], y[15005];
    static long long out[15005];
    int n, m, q;
    if (scanf("%d %d %d", &n, &m, &q) != 3) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int i = 0; i < m; i++) scanf("%d %d %d", &u[i], &v[i], &w[i]);
    for (int i = 0; i < q; i++) scanf("%d %d %d", &type[i], &x[i], &y[i]);
    int k = collect_wood(n, m, q, a, u, v, w, type, x, y, out);
    for (int i = 0; i < k; i++) printf("%lld\n", out[i]);
    return 0;
}
