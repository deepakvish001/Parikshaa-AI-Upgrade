#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int *head, *nxt, *to, *up, *pe, *part, *sz;
static char* gone;
static int total;

static void graph(int n, const int* u, const int* v) {
    head = (int*)malloc((n + 1) * sizeof(int));
    nxt = (int*)malloc(2 * n * sizeof(int));
    to = (int*)malloc(2 * n * sizeof(int));
    up = (int*)calloc(n + 1, sizeof(int));
    pe = (int*)calloc(n + 1, sizeof(int));
    part = (int*)calloc(n + 1, sizeof(int));
    sz = (int*)calloc(n + 1, sizeof(int));
    gone = (char*)calloc(n + 1, 1);
    for (int x = 0; x <= n; x++) head[x] = -1;
    for (int e = 0; e < n - 1; e++) {
        to[2 * e] = v[e];
        nxt[2 * e] = head[u[e]];
        head[u[e]] = 2 * e;
        to[2 * e + 1] = u[e];
        nxt[2 * e + 1] = head[v[e]];
        head[v[e]] = 2 * e + 1;
    }
}

static void walk(int root, int parent) {
    up[root] = parent;
    part[0] = root;
    total = 1;
    for (int i = 0; i < total; i++) {
        int x = part[i];
        for (int k = head[x]; k >= 0; k = nxt[k]) {
            int y = to[k];
            if (y != up[x] && !gone[y]) {
                up[y] = x;
                pe[y] = k >> 1;
                part[total++] = y;
            }
        }
    }
}

static int centre_of(int start) {
    walk(start, 0);
    for (int i = 0; i < total; i++) sz[part[i]] = 1;
    for (int i = total - 1; i >= 0; i--) {
        int x = part[i];
        if (2 * sz[x] >= total) return x;
        sz[up[x]] += sz[x];
    }
    return start;
}
static int by_value(const void* a, const void* b) {
    long long x = *(const long long*)a, y = *(const long long*)b;
    return x < y ? -1 : x > y;
}

static long long safe_pairs(long long* arms, int m) {
    qsort(arms, m, sizeof(long long), by_value);
    long long* keys = (long long*)malloc((m + 1) * sizeof(long long));
    for (int i = 0; i < m; i++) keys[i] = arms[i] & ((1 << 30) - 1);
    qsort(keys, m, sizeof(long long), by_value);
    int* tree = (int*)calloc(m + 1, sizeof(int));
    long long found = 0;
    for (int j = m - 1; j >= 0; j--) {
        long long low = arms[j] >> 30, sum = arms[j] & ((1 << 30) - 1);
        int lo = 0, hi = m;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (keys[mid] <= low - sum) lo = mid + 1;
            else hi = mid;
        }
        for (int i = lo; i > 0; i -= i & -i) found += tree[i];
        lo = 0;
        hi = m;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (keys[mid] < sum) lo = mid + 1;
            else hi = mid;
        }
        for (int i = lo + 1; i <= m; i += i & -i) tree[i]++;
    }
    free(keys);
    free(tree);
    return found;
}
long long count_runs(int n, const int* u, const int* v, const int* f, const int* r) {
    graph(n, u, v);
    long long ans = 0;
    int* sum = (int*)calloc(n + 1, sizeof(int));
    int* low = (int*)calloc(n + 1, sizeof(int));
    int* todo = (int*)calloc(n + 1, sizeof(int));
    long long* arms = (long long*)malloc((n + 1) * sizeof(long long));
    long long* own = (long long*)malloc((n + 1) * sizeof(long long));
    int left = 0;
    todo[left++] = 1;
    while (left > 0) {
        int c = centre_of(todo[--left]);
        gone[c] = 1;
        sum[c] = 0;
        low[c] = 1 << 30;
        int all = 0;
        arms[all++] = (long long)(1 << 30) << 30;
        for (int q = head[c]; q >= 0; q = nxt[q]) {
            int b = to[q];
            if (gone[b]) continue;
            pe[b] = q >> 1;
            walk(b, c);
            int mine = 0;
            for (int j = 0; j < total; j++) {
                int x = part[j];
                sum[x] = sum[up[x]] + f[pe[x]];
                low[x] = low[up[x]] < r[pe[x]] ? low[up[x]] : r[pe[x]];
                if (sum[x] <= low[x]) own[mine++] = ((long long)low[x] << 30) | sum[x];
            }
            for (int j = 0; j < mine; j++) arms[all++] = own[j];
            ans -= safe_pairs(own, mine);
            todo[left++] = b;
        }
        ans += safe_pairs(arms, all);
    }
    return ans;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* u = (int*)calloc(n, sizeof(int));
    int* v = (int*)calloc(n, sizeof(int));
    int* f = (int*)calloc(n, sizeof(int));
    int* r = (int*)calloc(n, sizeof(int));
    for (int i = 0; i < n - 1; i++) {
        if (scanf("%d %d %d %d", &u[i], &v[i], &f[i], &r[i]) != 4) return 0;
    }
    printf("%lld\n", count_runs(n, u, v, f, r));
    return 0;
}
