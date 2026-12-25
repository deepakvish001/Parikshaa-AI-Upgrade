#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int parent[100005], first[100005], last[100005], size_n;
static long long tree[100005];

static int root(int i) {
    while (parent[i] != i) {
        parent[i] = parent[parent[i]];
        i = parent[i];
    }
    return i;
}

static void add(int i, long long delta) {
    for (; i <= size_n; i += i & -i) tree[i] += delta;
}

static long long upto(int i) {
    long long s = 0;
    for (; i > 0; i &= i - 1) s += tree[i];
    return s;
}

static long long windows(long long m) {
    return m * (m + 1) / 2;
}

static int by_key(const void* a, const void* b) {
    long long x = *(const long long*)a, y = *(const long long*)b;
    return x < y ? -1 : x > y;
}

/* v[1..n] are the vibrations, query k is (l[k], r[k], x[k]). Write one answer a query. */
void calm_windows(int n, const int* v, int q, const int* l, const int* r, const int* x, long long* answer) {
    static long long order[100005], by[100005];
    static char calm[100005];
    size_n = n;
    for (int i = 1; i <= n; i++) {
        parent[i] = i;
        order[i - 1] = v[i] * 1000000LL + i;
    }
    for (int k = 0; k < q; k++) by[k] = x[k] * 1000000LL + k;
    qsort(order, n, sizeof(long long), by_key);
    qsort(by, q, sizeof(long long), by_key);
    int done = 0;
    for (int at = 0; at < q; at++) {
        int k = (int)(by[at] % 1000000);
        while (done < n && order[done] / 1000000 <= x[k]) {
            int i = (int)(order[done++] % 1000000);
            calm[i] = 1;
            int lo = i, hi = i;
            for (int j = i - 1; j <= i + 1; j += 2) {
                if (!calm[j]) continue;
                int t = root(j);
                add(first[t], -windows(last[t] - first[t] + 1));
                parent[t] = i;
                if (first[t] < lo) lo = first[t];
                if (last[t] > hi) hi = last[t];
            }
            first[i] = lo;
            last[i] = hi;
            add(lo, windows(hi - lo + 1));
        }
        long long total = 0;
        int left = l[k], right = r[k];
        if (calm[left]) {
            int end = last[root(left)];
            if (end > r[k]) end = r[k];
            total += windows(end - left + 1);
            left = end + 1;
        }
        if (left <= r[k] && calm[r[k]]) {
            int start = first[root(r[k])];
            total += windows(r[k] - start + 1);
            right = start - 1;
        }
        if (left <= right) total += upto(right) - upto(left - 1);
        answer[k] = total;
    }
}

int main(void) {
    static int v[100005], l[100005], r[100005], x[100005];
    static long long answer[100005];
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    for (int i = 1; i <= n; i++) scanf("%d", &v[i]);
    for (int k = 0; k < q; k++) scanf("%d %d %d", &l[k], &r[k], &x[k]);
    calm_windows(n, v, q, l, r, x, answer);
    for (int k = 0; k < q; k++) printf("%lld\n", answer[k]);
    return 0;
}
