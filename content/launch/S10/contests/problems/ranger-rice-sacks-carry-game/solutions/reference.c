#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static void change(int n, int k, int* tree, int* now, const int* depth, const int* enter, int u, int x) {
    int delta = now[u] ^ x, m = 2 * k;
    now[u] = x;
    if (!delta) return;
    for (int j = 0; j < k; j++) {
        int lane = ((depth[u] - 1 - j) % m + m) % m;
        for (int i = enter[u] + 1; i <= n; i += i & -i) tree[(size_t)i * m + lane] ^= delta;
    }
}
/* parent[i] for camps i = 2..n, sacks[i] for camps 1..n; event i is kind[i], who[i], x[i]. Write one letter per game and a closing zero. */
void sack_game(int n, const int* parent, const int* sacks, int k, int q, const int* kind, const int* who, const int* x, char* out) {
    int* head = (int*)calloc(n + 1, sizeof(int));
    int* next = (int*)calloc(n + 1, sizeof(int));
    int* depth = (int*)calloc(n + 1, sizeof(int));
    int* enter = (int*)calloc(n + 1, sizeof(int));
    int* size = (int*)calloc(n + 1, sizeof(int));
    int* order = (int*)calloc(n + 1, sizeof(int));
    int* todo = (int*)calloc(n + 1, sizeof(int));
    for (int i = 2; i <= n; i++) {
        next[i] = head[parent[i]];
        head[parent[i]] = i;
    }
    int top = 0, seen = 0;
    todo[top++] = 1;
    while (top > 0) {
        int u = todo[--top];
        enter[u] = seen;
        order[seen++] = u;
        for (int c = head[u]; c; c = next[c]) {
            depth[c] = depth[u] + 1;
            todo[top++] = c;
        }
    }
    for (int i = 1; i <= n; i++) size[i] = 1;
    for (int i = n - 1; i > 0; i--) size[parent[order[i]]] += size[order[i]];
    int m = 2 * k;
    int* tree = (int*)calloc((size_t)(n + 1) * m, sizeof(int));
    int* now = (int*)calloc(n + 1, sizeof(int));
    for (int u = 1; u <= n; u++) change(n, k, tree, now, depth, enter, u, sacks[u]);
    int games = 0;
    for (int e = 0; e < q; e++) {
        int u = who[e];
        if (kind[e] == 1) {
            change(n, k, tree, now, depth, enter, u, x[e]);
        } else {
            int lane = depth[u] % m, value = 0;
            for (int i = enter[u] + size[u]; i > 0; i &= i - 1) value ^= tree[(size_t)i * m + lane];
            for (int i = enter[u]; i > 0; i &= i - 1) value ^= tree[(size_t)i * m + lane];
            out[games++] = value ? 'A' : 'B';
        }
    }
    out[games] = 0;
}

int main(void) {
    int n, q, k;
    if (scanf("%d %d %d", &n, &q, &k) != 3) return 0;
    int* parent = (int*)calloc(n + 1, sizeof(int));
    int* sacks = (int*)calloc(n + 1, sizeof(int));
    for (int i = 2; i <= n; i++) scanf("%d", &parent[i]);
    for (int i = 1; i <= n; i++) scanf("%d", &sacks[i]);
    int* kind = (int*)calloc(q, sizeof(int));
    int* who = (int*)calloc(q, sizeof(int));
    int* x = (int*)calloc(q, sizeof(int));
    for (int i = 0; i < q; i++) {
        scanf("%d %d", &kind[i], &who[i]);
        if (kind[i] == 1) scanf("%d", &x[i]);
    }
    char* out = (char*)malloc(q + 1);
    sack_game(n, parent, sacks, k, q, kind, who, x, out);
    puts(out);
    return 0;
}
