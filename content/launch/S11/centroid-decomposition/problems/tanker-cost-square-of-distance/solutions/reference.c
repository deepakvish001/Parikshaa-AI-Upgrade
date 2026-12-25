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
int filling_costs(int n, int q, const int* u, const int* v, const int* type, const int* x, long long* out) {
    graph(n, u, v);
    int (*above)[18][3] = malloc((n + 1) * sizeof(*above));
    int* levels = (int*)calloc(n + 1, sizeof(int));
    int* far = (int*)calloc(n + 1, sizeof(int));
    int* todo = (int*)calloc(n + 1, sizeof(int));
    long long* cnt = (long long*)calloc(2 * n + 1, sizeof(long long));
    long long* one = (long long*)calloc(2 * n + 1, sizeof(long long));
    long long* two = (long long*)calloc(2 * n + 1, sizeof(long long));
    int groups = 0, left = 0;
    todo[left++] = 1;
    while (left > 0) {
        int c = centre_of(todo[--left]);
        gone[c] = 1;
        int group = ++groups;
        above[c][levels[c]][0] = group;
        above[c][levels[c]][1] = 0;
        above[c][levels[c]++][2] = 0;
        for (int e = head[c]; e >= 0; e = nxt[e]) {
            int b = to[e];
            if (gone[b]) continue;
            pe[b] = e >> 1;
            far[c] = 0;
            groups++;
            walk(b, c);
            for (int j = 0; j < total; j++) {
                int y = part[j];
                far[y] = far[up[y]] + 1;
                above[y][levels[y]][0] = group;
                above[y][levels[y]][1] = groups;
                above[y][levels[y]++][2] = far[y];
            }
            todo[left++] = b;
        }
    }
    char* open = (char*)calloc(n + 1, 1);
    int made = 0;
    for (int j = 0; j < q; j++) {
        int at = x[j];
        if (type[j] == 1) {
            open[at] ^= 1;
            long long sign = open[at] ? 1 : -1;
            for (int k = 0; k < levels[at]; k++) {
                long long d = above[at][k][2];
                for (int side = 0; side < 2; side++) {
                    int g = above[at][k][side];
                    cnt[g] += sign;
                    one[g] += sign * d;
                    two[g] += sign * d * d;
                }
            }
        } else {
            long long sum = 0;
            for (int k = 0; k < levels[at]; k++) {
                int w = above[at][k][0], b = above[at][k][1];
                long long d = above[at][k][2], c0 = cnt[w], c1 = one[w], c2 = two[w];
                if (b > 0) {
                    c0 -= cnt[b];
                    c1 -= one[b];
                    c2 -= two[b];
                }
                sum += c0 * d * d + 2 * d * c1 + c2;
            }
            out[made++] = sum;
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
    for (int i = 0; i < n - 1; i++) {
        if (scanf("%d %d", &u[i], &v[i]) != 2) return 0;
    }
    for (int j = 0; j < q; j++) {
        if (scanf("%d %d", &type[j], &x[j]) != 2) return 0;
    }
    long long* out = (long long*)calloc(q, sizeof(long long));
    int made = filling_costs(n, q, u, v, type, x, out);
    for (int j = 0; j < made; j++) printf("%lld\n", out[j]);
    return 0;
}
