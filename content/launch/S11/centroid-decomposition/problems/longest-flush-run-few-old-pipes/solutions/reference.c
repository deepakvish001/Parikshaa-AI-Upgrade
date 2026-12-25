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
int longest_run(int n, int k, const int* u, const int* v, const int* len, const int* old) {
    graph(n, u, v);
    int best = 0;
    int* used = (int*)calloc(n + 1, sizeof(int));
    int* far = (int*)calloc(n + 1, sizeof(int));
    int* todo = (int*)calloc(n + 1, sizeof(int));
    int* tree = (int*)calloc(n + 3, sizeof(int));
    int left = 0;
    todo[left++] = 1;
    while (left > 0) {
        int c = centre_of(todo[--left]);
        gone[c] = 1;
        int cap = (k < total ? k : total) + 1;
        for (int i = 1; i <= cap; i++) tree[i] = -1;
        for (int i = 1; i <= cap; i += i & -i) tree[i] = 0;
        used[c] = 0;
        far[c] = 0;
        for (int q = head[c]; q >= 0; q = nxt[q]) {
            int b = to[q];
            if (gone[b]) continue;
            pe[b] = q >> 1;
            walk(b, c);
            for (int j = 0; j < total; j++) {
                int x = part[j];
                used[x] = used[up[x]] + old[pe[x]];
                far[x] = far[up[x]] + len[pe[x]];
                int other = -1;
                int from = k - used[x] + 1 < cap ? k - used[x] + 1 : cap;
                for (int i = from; i > 0; i -= i & -i)
                    if (tree[i] > other) other = tree[i];
                if (other >= 0 && far[x] + other > best) best = far[x] + other;
            }
            for (int j = 0; j < total; j++) {
                int x = part[j];
                if (used[x] <= k)
                    for (int i = used[x] + 1; i <= cap; i += i & -i)
                        if (far[x] > tree[i]) tree[i] = far[x];
            }
            todo[left++] = b;
        }
    }
    return best;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* u = (int*)calloc(n, sizeof(int));
    int* v = (int*)calloc(n, sizeof(int));
    int* len = (int*)calloc(n, sizeof(int));
    int* old = (int*)calloc(n, sizeof(int));
    for (int i = 0; i < n - 1; i++) {
        if (scanf("%d %d %d %d", &u[i], &v[i], &len[i], &old[i]) != 4) return 0;
    }
    printf("%d\n", longest_run(n, k, u, v, len, old));
    return 0;
}
