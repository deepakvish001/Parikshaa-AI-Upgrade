#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int parent_[50005], size_[50005], merged_[50005], start_[30005], at_[30005], us_[30005], vs_[30005], top_;
static long long pairs_, *answer_;

static int root_(int x) {
    while (parent_[x] != x) x = parent_[x];
    return x;
}

static void add_(int first, int last) {
    for (int i = start_[first]; i < start_[last + 1]; i++) {
        int u = root_(us_[i]), v = root_(vs_[i]);
        if (u == v) continue;
        if (size_[u] < size_[v]) { int t = u; u = v; v = t; }
        pairs_ += (long long)size_[u] * size_[v];
        parent_[v] = u;
        size_[u] += size_[v];
        merged_[top_++] = v;
    }
}

static void undo_(int mark) {
    while (top_ > mark) {
        int v = merged_[--top_];
        int u = parent_[v];
        size_[u] -= size_[v];
        pairs_ -= (long long)size_[u] * size_[v];
        parent_[v] = v;
    }
}

static void solve_(int lo, int hi) {
    if (lo == hi) {
        answer_[lo - 1] = pairs_;
        return;
    }
    int mid = (lo + hi) / 2;
    int mark = top_;
    add_(mid + 1, hi);
    solve_(lo, mid);
    undo_(mark);
    add_(lo, mid);
    solve_(mid + 1, hi);
    undo_(mark);
}

/* road i is (u[i], v[i], g[i]). Writes the k counts into out. */
void open_pairs(int n, int k, int m, const int* u, const int* v, const int* g, long long* out) {
    for (int i = 0; i < m; i++) start_[g[i] + 1]++;
    for (int i = 1; i <= k + 1; i++) start_[i] += start_[i - 1];
    for (int i = 0; i <= k; i++) at_[i] = start_[i];
    for (int i = 0; i < m; i++) {
        us_[at_[g[i]]] = u[i];
        vs_[at_[g[i]]++] = v[i];
    }
    for (int i = 0; i <= n; i++) {
        parent_[i] = i;
        size_[i] = 1;
    }
    answer_ = out;
    solve_(1, k);
}

int main(void) {
    static int u[30005], v[30005], g[30005];
    static long long out[30005];
    int n, m, k;
    if (scanf("%d %d %d", &n, &m, &k) != 3) return 0;
    for (int i = 0; i < m; i++) scanf("%d %d %d", &u[i], &v[i], &g[i]);
    open_pairs(n, k, m, u, v, g, out);
    for (int i = 0; i < k; i++) printf("%lld\n", out[i]);
    return 0;
}
