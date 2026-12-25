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
static int *trees[1 << 17], sizes[1 << 17];

static int covering(int g, int d) {
    int sum = 0;
    for (int i = sizes[g] - d; i > 0; i &= i - 1) sum += trees[g][i];
    return sum;
}
int reaching_pumps(int n, int q, const int* u, const int* v, const int* type, const int* x, const int* r, int* out) {
    graph(n, u, v);
    int (*above)[18][3] = malloc((n + 1) * sizeof(*above));
    int* levels = (int*)calloc(n + 1, sizeof(int));
    int* far = (int*)calloc(n + 1, sizeof(int));
    int* todo = (int*)calloc(n + 1, sizeof(int));
    int groups = 0, left = 0;
    todo[left++] = 1;
    while (left > 0) {
        int c = centre_of(todo[--left]);
        gone[c] = 1;
        int group = ++groups;
        sizes[group] = total;
        trees[group] = (int*)calloc(total + 1, sizeof(int));
        above[c][levels[c]][0] = group;
        above[c][levels[c]][1] = 0;
        above[c][levels[c]++][2] = 0;
        for (int e = head[c]; e >= 0; e = nxt[e]) {
            int b = to[e];
            if (gone[b]) continue;
            pe[b] = e >> 1;
            far[c] = 0;
            walk(b, c);
            int mine = ++groups;
            sizes[mine] = total + 1;
            trees[mine] = (int*)calloc(total + 2, sizeof(int));
            for (int j = 0; j < total; j++) {
                int y = part[j];
                far[y] = far[up[y]] + 1;
                above[y][levels[y]][0] = group;
                above[y][levels[y]][1] = mine;
                above[y][levels[y]++][2] = far[y];
            }
            todo[left++] = b;
        }
    }
    int* now = (int*)malloc((n + 1) * sizeof(int));
    for (int i = 0; i <= n; i++) now[i] = -1;
    int made = 0;
    for (int j = 0; j < q; j++) {
        int at = x[j], kind = type[j];
        if (kind == 3) {
            int sum = 0;
            for (int k = 0; k < levels[at]; k++) {
                sum += covering(above[at][k][0], above[at][k][2]);
                if (above[at][k][1] > 0) sum -= covering(above[at][k][1], above[at][k][2]);
            }
            out[made++] = sum;
        } else {
            int next = kind == 1 ? r[j] : -1;
            for (int turn = 0; turn < 2; turn++) {
                int reach = turn == 0 ? now[at] : next, sign = turn == 0 ? -1 : 1;
                if (reach < 0) continue;
                for (int k = 0; k < levels[at]; k++) {
                    int extra = reach - above[at][k][2];
                    if (extra < 0) continue;
                    for (int side = 0; side < 2; side++) {
                        int g = above[at][k][side];
                        if (g == 0) continue;
                        int size = sizes[g];
                        for (int i = size - (extra < size - 1 ? extra : size - 1); i <= size; i += i & -i) trees[g][i] += sign;
                    }
                }
            }
            now[at] = next;
        }
    }
    return made;
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* u = (int*)calloc(n, sizeof(int));
    int* v = (int*)calloc(n, sizeof(int));
    int* type = (int*)calloc(q, sizeof(int));
    int* x = (int*)calloc(q, sizeof(int));
    int* r = (int*)calloc(q, sizeof(int));
    for (int i = 0; i < n - 1; i++) {
        if (scanf("%d %d", &u[i], &v[i]) != 2) return 0;
    }
    for (int j = 0; j < q; j++) {
        if (scanf("%d %d", &type[j], &x[j]) != 2) return 0;
        if (type[j] == 1 && scanf("%d", &r[j]) != 1) return 0;
    }
    int* out = (int*)calloc(q, sizeof(int));
    int made = reaching_pumps(n, q, u, v, type, x, r, out);
    for (int j = 0; j < made; j++) printf("%d\n", out[j]);
    return 0;
}
