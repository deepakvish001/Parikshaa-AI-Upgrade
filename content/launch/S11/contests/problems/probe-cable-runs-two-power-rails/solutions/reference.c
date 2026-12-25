#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int *up_, *side_, *sz_, *moved_, *into_;
static const int *eu_, *ev_;
static int top_, parts_, odd_, m_;

static void add_cable(int i) {
    int u = eu_[i], v = ev_[i], p = 0;
    while (up_[u] != u) p ^= side_[u], u = up_[u];
    while (up_[v] != v) p ^= side_[v], v = up_[v];
    if (u == v) {
        if (!p) {
            odd_++;
            moved_[top_++] = 0;
        }
        return;
    }
    if (sz_[u] < sz_[v]) {
        int t = u;
        u = v;
        v = t;
    }
    up_[v] = u;
    side_[v] = p ^ 1;
    sz_[u] += sz_[v];
    parts_--;
    moved_[top_] = v;
    into_[top_++] = u;
}

static void undo_to(int mark) {
    while (top_ > mark) {
        int v = moved_[--top_];
        if (v) {
            up_[v] = v;
            side_[v] = 0;
            sz_[into_[top_]] -= sz_[v];
            parts_++;
        } else {
            odd_--;
        }
    }
}

static void first_ends(int* found, int want_odd, int a, int b, int lo, int hi) {
    if (a > b) return;
    int mid = (a + b) / 2, start = top_;
    int upto = b + 1 < lo ? b + 1 : lo;
    for (int i = mid; i < upto; i++) add_cable(i);
    int end = lo > mid ? lo : mid;
    while (end < m_) {
        add_cable(end);
        if (want_odd ? odd_ > 0 : parts_ == 1) break;
        end++;
    }
    found[mid] = end;
    undo_to(start);
    for (int i = mid; i < upto; i++) add_cable(i);
    first_ends(found, want_odd, a, mid - 1, lo, end);
    undo_to(start);
    for (int i = lo > b + 1 ? lo : b + 1; i < end; i++) add_cable(i);
    first_ends(found, want_odd, mid + 1, b, end, hi);
    undo_to(start);
}
/* cable i joins a[i] and b[i], in log order. Returns the number of good runs. */
long long count_runs(int n, int m, const int* a, const int* b) {
    up_ = (int*)malloc((n + 1) * sizeof(int));
    side_ = (int*)calloc(n + 1, sizeof(int));
    sz_ = (int*)malloc((n + 1) * sizeof(int));
    moved_ = (int*)malloc((2 * m + 5) * sizeof(int));
    into_ = (int*)malloc((2 * m + 5) * sizeof(int));
    eu_ = a;
    ev_ = b;
    top_ = 0;
    parts_ = n;
    odd_ = 0;
    m_ = m;
    for (int i = 0; i <= n; i++) {
        up_[i] = i;
        sz_[i] = 1;
    }
    int* joined = (int*)calloc(m, sizeof(int));
    int* broken = (int*)calloc(m, sizeof(int));
    first_ends(joined, 0, 0, m - 1, 0, m);
    first_ends(broken, 1, 0, m - 1, 0, m);
    long long good = 0;
    for (int l = 0; l < m; l++)
        if (broken[l] > joined[l]) good += broken[l] - joined[l];
    free(up_);
    free(side_);
    free(sz_);
    free(moved_);
    free(into_);
    free(joined);
    free(broken);
    return good;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* a = (int*)malloc(m * sizeof(int));
    int* b = (int*)malloc(m * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d", &a[i], &b[i]);
    printf("%lld\n", count_runs(n, m, a, b));
    free(a);
    free(b);
    return 0;
}
