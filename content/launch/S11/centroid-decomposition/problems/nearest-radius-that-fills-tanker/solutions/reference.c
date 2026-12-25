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
static long long* sums[1 << 17];
static int sizes[1 << 17];
void smallest_reach(int n, int q, const int* a, const int* u, const int* v, const int* s, const long long* need, int* out) {
    graph(n, u, v);
    int (*above)[18][3] = malloc((n + 1) * sizeof(*above));
    int* levels = (int*)calloc(n + 1, sizeof(int));
    int* far = (int*)calloc(n + 1, sizeof(int));
    int* todo = (int*)calloc(n + 1, sizeof(int));
    long long* all = (long long*)calloc(n + 1, sizeof(long long));
    long long* side = (long long*)calloc(n + 1, sizeof(long long));
    int groups = 0, left = 0;
    todo[left++] = 1;
    while (left > 0) {
        int c = centre_of(todo[--left]);
        gone[c] = 1;
        far[c] = 0;
        int group = ++groups, deepest = 0, size = total;
        memset(all, 0, (size + 1) * sizeof(long long));
        all[0] = a[c];
        above[c][levels[c]][0] = group;
        above[c][levels[c]][1] = 0;
        above[c][levels[c]++][2] = 0;
        for (int e = head[c]; e >= 0; e = nxt[e]) {
            int b = to[e];
            if (gone[b]) continue;
            pe[b] = e >> 1;
            walk(b, c);
            int mine = ++groups, far2 = 0;
            memset(side, 0, (total + 1) * sizeof(long long));
            for (int j = 0; j < total; j++) {
                int y = part[j];
                int d = far[y] = far[up[y]] + 1;
                if (d > far2) far2 = d;
                side[d] += a[y];
                all[d] += a[y];
                above[y][levels[y]][0] = group;
                above[y][levels[y]][1] = mine;
                above[y][levels[y]++][2] = d;
            }
            for (int i = 1; i <= far2; i++) side[i] += side[i - 1];
            sizes[mine] = far2 + 1;
            sums[mine] = (long long*)malloc((far2 + 1) * sizeof(long long));
            memcpy(sums[mine], side, (far2 + 1) * sizeof(long long));
            if (far2 > deepest) deepest = far2;
            todo[left++] = b;
        }
        for (int i = 1; i <= deepest; i++) all[i] += all[i - 1];
        sizes[group] = deepest + 1;
        sums[group] = (long long*)malloc((deepest + 1) * sizeof(long long));
        memcpy(sums[group], all, (deepest + 1) * sizeof(long long));
    }
    for (int k = 0; k < q; k++) {
        int at = s[k], low = 0, high = n;
        while (low < high) {
            int mid = (low + high) / 2;
            long long water = 0;
            for (int j = 0; j < levels[at]; j++) {
                int rest = mid - above[at][j][2];
                if (rest < 0) continue;
                int w = above[at][j][0], o = above[at][j][1];
                water += sums[w][rest < sizes[w] ? rest : sizes[w] - 1];
                if (o > 0) water -= sums[o][rest < sizes[o] ? rest : sizes[o] - 1];
            }
            if (water >= need[k]) high = mid;
            else low = mid + 1;
        }
        out[k] = low < n ? low : -1;
    }
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* a = (int*)calloc(n + 1, sizeof(int));
    int* u = (int*)calloc(n, sizeof(int));
    int* v = (int*)calloc(n, sizeof(int));
    int* s = (int*)calloc(q, sizeof(int));
    long long* need = (long long*)calloc(q, sizeof(long long));
    for (int i = 1; i <= n; i++)
        if (scanf("%d", &a[i]) != 1) return 0;
    for (int i = 0; i < n - 1; i++) {
        if (scanf("%d %d", &u[i], &v[i]) != 2) return 0;
    }
    for (int k = 0; k < q; k++) {
        if (scanf("%d %lld", &s[k], &need[k]) != 2) return 0;
    }
    int* out = (int*)calloc(q, sizeof(int));
    smallest_reach(n, q, a, u, v, s, need, out);
    for (int k = 0; k < q; k++) printf("%d\n", out[k]);
    return 0;
}
