#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int parent[70005], sz[70005], history_[70005];
static int depth = 0, days = 0;
static long long pairs = 0, need = 0;
static const int *from, *to;

static void join(int i) {
    int u = from[i - 1], v = to[i - 1];
    while (parent[u] != u) u = parent[u];
    while (parent[v] != v) v = parent[v];
    if (u == v) return;
    if (sz[u] < sz[v]) {
        int t = u;
        u = v;
        v = t;
    }
    pairs += (long long)sz[u] * sz[v];
    parent[v] = u;
    sz[u] += sz[v];
    history_[depth++] = v;
}

static void undo(int mark) {
    while (depth > mark) {
        int child = history_[--depth];
        int root = parent[child];
        sz[root] -= sz[child];
        pairs -= (long long)sz[root] * sz[child];
        parent[child] = child;
    }
}

static void solve(int low, int high, int first, int last, int* out) {
    if (low > high) return;
    int mid = (low + high) / 2;
    int base = depth;
    for (int i = mid; i <= high && i < first; i++) join(i);
    int mark = depth;
    int found = days + 1;
    for (int day = first > mid ? first : mid; day <= last && day <= days; day++) {
        join(day);
        if (pairs >= need) {
            found = day;
            break;
        }
    }
    out[mid - 1] = found <= days ? found : -1;
    undo(mark);
    solve(low, mid - 1, first, found, out);
    undo(base);
    for (int i = first > high + 1 ? first : high + 1; i < found; i++) join(i);
    solve(mid + 1, high, found, last, out);
    undo(base);
}
/* Tube i joins tu[i] and tv[i] and is fitted on day i+1; out gets m answers. */
void first_days(int n, long long P, int m, const int* tu, const int* tv, int* out) {
    for (int i = 0; i <= n; i++) {
        parent[i] = i;
        sz[i] = 1;
    }
    from = tu;
    to = tv;
    days = m;
    need = P;
    solve(1, m, 1, m + 1, out);
}

int main(void) {
    int n, m;
    long long P;
    if (scanf("%d %d %lld", &n, &m, &P) != 3) return 0;
    int* tu = (int*)malloc(m * sizeof(int));
    int* tv = (int*)malloc(m * sizeof(int));
    int* out = (int*)calloc(m, sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d", &tu[i], &tv[i]);
    first_days(n, P, m, tu, tv, out);
    for (int i = 0; i < m; i++) printf("%d ", out[i]);
    printf("\n");
    return 0;
}
