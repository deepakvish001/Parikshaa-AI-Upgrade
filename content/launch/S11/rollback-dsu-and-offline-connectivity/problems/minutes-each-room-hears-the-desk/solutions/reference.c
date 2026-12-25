#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int parent[30005], sz[30005], total[30005], base_[30005], history_[30005];
static int depth = 0;
static int times_[50010];
static int heads[200050], follow[1000000], held[1000000], used = 0;

static int by_value(const void* a, const void* b) {
    int x = *(const int*)a, y = *(const int*)b;
    return (x > y) - (x < y);
}

static void place(int node, int low, int high, int first, int last, int tube) {
    if (first <= low && high <= last) {
        held[used] = tube;
        follow[used] = heads[node];
        heads[node] = ++used;
        return;
    }
    int mid = (low + high) / 2;
    if (first <= mid) place(2 * node, low, mid, first, last, tube);
    if (last > mid) place(2 * node + 1, mid + 1, high, first, last, tube);
}

static void walk(int node, int low, int high, const int* tu, const int* tv) {
    int mark = depth;
    for (int i = heads[node]; i; i = follow[i - 1]) {
        int u = tu[held[i - 1]], v = tv[held[i - 1]];
        while (parent[u] != u) u = parent[u];
        while (parent[v] != v) v = parent[v];
        if (u != v) {
            if (sz[u] < sz[v]) {
                int t = u;
                u = v;
                v = t;
            }
            parent[v] = u;
            sz[u] += sz[v];
            base_[v] = total[u];
            history_[depth++] = v;
        }
    }
    if (low < high) {
        int mid = (low + high) / 2;
        walk(2 * node, low, mid, tu, tv);
        walk(2 * node + 1, mid + 1, high, tu, tv);
    } else {
        int desk = 1;
        while (parent[desk] != desk) desk = parent[desk];
        total[desk] += times_[low + 1] - times_[low];
    }
    while (depth > mark) {
        int child = history_[--depth];
        int root = parent[child];
        total[child] += total[root] - base_[child];
        sz[root] -= sz[child];
        parent[child] = child;
    }
}

static int where(int count, int t) {
    int low = 0, high = count - 1;
    while (low < high) {
        int mid = (low + high) / 2;
        if (times_[mid] < t) low = mid + 1;
        else high = mid;
    }
    return low;
}
/* Tube i joins tu[i] and tv[i] from minute tl[i] to tr[i]; out gets n totals. */
void desk_minutes(int n, int T, int m, const int* tu, const int* tv, const int* tl, const int* tr, int* out) {
    int all = 0;
    times_[all++] = 0;
    times_[all++] = T;
    for (int i = 0; i < m; i++) {
        times_[all++] = tl[i];
        times_[all++] = tr[i];
    }
    qsort(times_, all, sizeof(int), by_value);
    int count = 1;
    for (int i = 1; i < all; i++)
        if (times_[i] != times_[count - 1]) times_[count++] = times_[i];
    int leaves = count - 1;
    for (int i = 0; i < m; i++) place(1, 0, leaves - 1, where(count, tl[i]), where(count, tr[i]) - 1, i);
    for (int i = 0; i <= n; i++) {
        parent[i] = i;
        sz[i] = 1;
    }
    walk(1, 0, leaves - 1, tu, tv);
    for (int i = 0; i < n; i++) out[i] = total[i + 1];
}

int main(void) {
    int n, m, T;
    if (scanf("%d %d %d", &n, &m, &T) != 3) return 0;
    int* tu = (int*)malloc((m + 1) * sizeof(int));
    int* tv = (int*)malloc((m + 1) * sizeof(int));
    int* tl = (int*)malloc((m + 1) * sizeof(int));
    int* tr = (int*)malloc((m + 1) * sizeof(int));
    int* out = (int*)calloc(n, sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d %d %d", &tu[i], &tv[i], &tl[i], &tr[i]);
    desk_minutes(n, T, m, tu, tv, tl, tr, out);
    for (int i = 0; i < n; i++) printf("%d ", out[i]);
    printf("\n");
    return 0;
}
