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
    return *(const int*)a - *(const int*)b;
}

static int up_to(const int* sorted, int size, int value) {
    int lo = 0, hi = size;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (sorted[mid] <= value) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}
void pipe_loads(int n, int k, const int* u, const int* v, const int* len, long long* load) {
    graph(n, u, v);
    long long* have = (long long*)calloc(n + 1, sizeof(long long));
    int* far = (int*)calloc(n + 1, sizeof(int));
    int* todo = (int*)calloc(n + 1, sizeof(int));
    int* every = (int*)malloc((n + 1) * sizeof(int));
    int* order = (int*)malloc((n + 1) * sizeof(int));
    int* own = (int*)malloc((n + 1) * sizeof(int));
    int* first = (int*)malloc((n + 2) * sizeof(int));
    int left = 0;
    todo[left++] = 1;
    while (left > 0) {
        int c = centre_of(todo[--left]);
        gone[c] = 1;
        far[c] = 0;
        every[0] = 0;
        int all = 0, branches = 0;
        for (int q = head[c]; q >= 0; q = nxt[q]) {
            int b = to[q];
            if (gone[b]) continue;
            pe[b] = q >> 1;
            walk(b, c);
            first[branches++] = all;
            for (int j = 0; j < total; j++) {
                int x = part[j];
                far[x] = far[up[x]] + len[pe[x]];
                order[all] = x;
                own[all] = far[x];
                every[++all] = far[x];
            }
            qsort(own + all - total, total, sizeof(int), by_value);
            todo[left++] = b;
        }
        first[branches] = all;
        qsort(every, all + 1, sizeof(int), by_value);
        for (int t = 0; t < branches; t++) {
            int from = first[t], size = first[t + 1] - from;
            for (int i = from; i < from + size; i++) {
                int x = order[i];
                have[x] = up_to(every, all + 1, k - far[x]) - up_to(own + from, size, k - far[x]);
            }
            for (int i = from + size - 1; i >= from; i--) {
                int x = order[i];
                load[pe[x]] += have[x];
                if (up[x] != c) have[up[x]] += have[x];
            }
        }
    }
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* u = (int*)calloc(n, sizeof(int));
    int* v = (int*)calloc(n, sizeof(int));
    int* len = (int*)calloc(n, sizeof(int));
    for (int i = 0; i < n - 1; i++) {
        if (scanf("%d %d %d", &u[i], &v[i], &len[i]) != 3) return 0;
    }
    long long* load = (long long*)calloc(n, sizeof(long long));
    pipe_loads(n, k, u, v, len, load);
    for (int i = 0; i < n - 1; i++) printf("%lld%c", load[i], i + 2 < n ? ' ' : '\n');
    return 0;
}
