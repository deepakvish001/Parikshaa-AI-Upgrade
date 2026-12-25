#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int* tree;
static int* first;
static int* depth;
static const int* motif_of;
static int kinds, total_n;

static void change(int d, int by) {
    for (; d <= total_n; d += d & -d) tree[d] += by;
}

static void add_weaver(int u) {
    int c = motif_of[u], d = depth[u];
    if (!first[c]) kinds++;
    else if (d < first[c]) change(first[c], -1);
    else return;
    first[c] = d;
    change(d, 1);
}

/* teacher[i] and motif[i] are for weaver i, 1..n. questions holds q pairs v k. Writes q numbers into out. */
void generations_needed(int n, int q, const int* teacher, const int* motif, const int* questions, int* out) {
    total_n = n;
    motif_of = motif;
    int* size = malloc((n + 1) * sizeof(int));
    int* heavy = calloc(n + 1, sizeof(int));
    int* place = calloc(n + 1, sizeof(int));
    int* free_at = calloc(n + 1, sizeof(int));
    int* order = malloc(n * sizeof(int));
    int* chain = malloc(n * sizeof(int));
    int* head = calloc(n + 1, sizeof(int));
    int* next_ask = malloc(q * sizeof(int));
    depth = calloc(n + 1, sizeof(int));
    first = calloc(n + 1, sizeof(int));
    tree = calloc(n + 1, sizeof(int));
    for (int v = 0; v <= n; v++) size[v] = 1;
    for (int v = n; v > 1; v--) {
        int p = teacher[v];
        size[p] += size[v];
        if (!heavy[p] || size[v] > size[heavy[p]]) heavy[p] = v;
    }
    free_at[1] = 1;
    order[0] = 1;
    depth[1] = 1;
    for (int v = 2; v <= n; v++) {
        int p = teacher[v];
        depth[v] = depth[p] + 1;
        place[v] = free_at[p];
        free_at[p] += size[v];
        free_at[v] = place[v] + 1;
        order[place[v]] = v;
    }
    for (int j = 0; j < q; j++) {
        int v = questions[2 * j];
        out[j] = -1;
        next_ask[j] = head[v];
        head[v] = j + 1;
    }
    int step = 1;
    while (2 * step <= n) step *= 2;
    for (int top = 1; top <= n; top++) {
        if (top > 1 && heavy[teacher[top]] == top) continue;
        int len = 0;
        for (int v = top; v; v = heavy[v]) chain[len++] = v;
        kinds = 0;
        int from = 0, to = 0;
        for (int x = len - 1; x >= 0; x--) {
            int v = chain[x], start = place[v], end = place[v] + size[v];
            if (to) {
                for (int i = start; i < from; i++) add_weaver(order[i]);
                for (int i = to; i < end; i++) add_weaver(order[i]);
            } else {
                for (int i = start; i < end; i++) add_weaver(order[i]);
            }
            from = start;
            to = end;
            for (int a = head[v]; a; a = next_ask[a - 1]) {
                int need = questions[2 * (a - 1) + 1];
                if (need > kinds) continue;
                int at = 0;
                for (int jump = step; jump; jump >>= 1)
                    if (at + jump <= n && tree[at + jump] < need) {
                        at += jump;
                        need -= tree[at];
                    }
                out[a - 1] = at + 1 - depth[v];
            }
        }
        for (int i = from; i < to; i++) {
            int c = motif[order[i]];
            if (first[c]) {
                change(first[c], -1);
                first[c] = 0;
            }
        }
    }
    free(size);
    free(heavy);
    free(place);
    free(free_at);
    free(order);
    free(chain);
    free(head);
    free(next_ask);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* motif = calloc(n + 1, sizeof(int));
    int* teacher = calloc(n + 1, sizeof(int));
    int* questions = malloc(2 * q * sizeof(int));
    int* out = calloc(q, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &motif[i]);
    for (int i = 2; i <= n; i++) scanf("%d", &teacher[i]);
    for (int i = 0; i < 2 * q; i++) scanf("%d", &questions[i]);
    generations_needed(n, q, teacher, motif, questions, out);
    for (int i = 0; i < q; i++) printf("%d\n", out[i]);
    return 0;
}
