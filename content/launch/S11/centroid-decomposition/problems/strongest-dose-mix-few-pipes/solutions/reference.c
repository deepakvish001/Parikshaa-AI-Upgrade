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
int strongest_mix(int n, int k, const int* u, const int* v, const int* c) {
    graph(n, u, v);
    int best = 0;
    int* mix = (int*)calloc(n + 1, sizeof(int));
    int* used = (int*)calloc(n + 1, sizeof(int));
    int* todo = (int*)calloc(n + 1, sizeof(int));
    int* zero = (int*)calloc(16 * n + 32, sizeof(int));
    int* one = (int*)calloc(16 * n + 32, sizeof(int));
    int* low = (int*)calloc(16 * n + 32, sizeof(int));
    int left = 0, size = 1;
    todo[left++] = 1;
    while (left > 0) {
        int centre = centre_of(todo[--left]);
        gone[centre] = 1;
        mix[centre] = used[centre] = 0;
        memset(zero, 0, size * sizeof(int));
        memset(one, 0, size * sizeof(int));
        size = 1;
        for (int bit = 15, node = 0; bit >= 0; bit--) {
            zero[node] = size;
            node = size;
            low[size++] = 0;
        }
        for (int e = head[centre]; e >= 0; e = nxt[e]) {
            int b = to[e];
            if (gone[b]) continue;
            pe[b] = e >> 1;
            walk(b, centre);
            for (int j = 0; j < total; j++) {
                int x = part[j];
                int value = mix[x] = mix[up[x]] ^ c[pe[x]];
                int room = k - (used[x] = used[up[x]] + 1);
                if (room < 0) continue;
                int node = 0, got = 0;
                for (int bit = 15; bit >= 0; bit--) {
                    int set = value >> bit & 1;
                    int want = set ? zero[node] : one[node];
                    if (want && low[want] <= room) {
                        node = want;
                        got |= 1 << bit;
                    } else {
                        node = set ? one[node] : zero[node];
                    }
                }
                if (got > best) best = got;
            }
            for (int j = 0; j < total; j++) {
                int x = part[j], value = mix[x], longness = used[x];
                if (longness > k) continue;
                int node = 0;
                for (int bit = 15; bit >= 0; bit--) {
                    int* side = (value >> bit & 1) ? one : zero;
                    int child = side[node];
                    if (!child) {
                        child = side[node] = size;
                        low[size++] = longness;
                    } else if (longness < low[child]) {
                        low[child] = longness;
                    }
                    node = child;
                }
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
    int* c = (int*)calloc(n, sizeof(int));
    for (int i = 0; i < n - 1; i++) {
        if (scanf("%d %d %d", &u[i], &v[i], &c[i]) != 3) return 0;
    }
    printf("%d\n", strongest_mix(n, k, u, v, c));
    return 0;
}
