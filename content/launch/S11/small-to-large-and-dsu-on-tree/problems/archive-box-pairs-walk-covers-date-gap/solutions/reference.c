#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static void change(int* tree, int limit, int key, int step) {
    for (; key <= limit; key += key & -key) tree[key] += step;
}
static int belowOrAt(const int* tree, int key) {
    int total = 0;
    for (; key > 0; key &= key - 1) total += tree[key];
    return total;
}
/* parent and year are 1-indexed; parent[1] is 0. Writes the counts for racks 1..n into out[0..n-1]. */
void far_enough_pairs(int n, const int* parent, const int* year, long long* out) {
    int* depth = (int*)calloc(n + 1, sizeof(int));
    int* size = (int*)malloc((n + 1) * sizeof(int));
    int* heavy = (int*)calloc(n + 1, sizeof(int));
    int* child = (int*)calloc(n + 1, sizeof(int));
    int* sibling = (int*)calloc(n + 1, sizeof(int));
    int* start = (int*)calloc(n + 1, sizeof(int));
    int* freeAt = (int*)calloc(n + 1, sizeof(int));
    int* order = (int*)malloc(n * sizeof(int));
    for (int v = 1; v <= n; v++) size[v] = 1;
    for (int v = 2; v <= n; v++) depth[v] = depth[parent[v]] + 1;
    for (int v = n; v > 1; v--) {
        int p = parent[v];
        size[p] += size[v];
        sibling[v] = child[p];
        child[p] = v;
        if (!heavy[p] || size[v] > size[heavy[p]]) heavy[p] = v;
    }
    for (int v = 1; v <= n; v++) {
        int p = parent[v];
        if (v > 1) {
            if (heavy[p] == v) start[v] = start[p] + 1;
            else { start[v] = freeAt[p]; freeAt[p] += size[v]; }
        }
        freeAt[v] = start[v] + 1 + (heavy[v] ? size[heavy[v]] : 0);
        order[start[v]] = v;
    }
    int shift = n, limit = 2 * n + 100000;
    int* low = (int*)calloc(limit + 1, sizeof(int));
    int* high = (int*)calloc(limit + 1, sizeof(int));
    long long* answer = (long long*)calloc(n + 1, sizeof(long long));
    for (int first = n - 1; first >= 0; first--) {
        int head = order[first];
        if (head > 1 && heavy[parent[head]] == head) continue;
        int last = first;
        while (heavy[order[last]]) last++;
        int held = 0;
        for (int at = last; at >= first; at--) {
            int v = order[at], turn = depth[v];
            for (int c = -1; c != 0; c = c < 0 ? child[v] : sibling[c]) {
                if (c > 0 && c == heavy[v]) continue;
                int from = c < 0 ? at : start[c], to = c < 0 ? at + 1 : start[c] + size[c];
                for (int k = from; k < to; k++) {
                    int b = order[k];
                    int over = held - belowOrAt(low, year[b] + depth[b] - 2 * turn + shift);
                    int under = belowOrAt(high, year[b] - depth[b] + 2 * turn - 1 + shift);
                    answer[v] += held - over - under;
                }
                for (int k = from; k < to; k++) {
                    int b = order[k];
                    change(low, limit, year[b] - depth[b] + shift, 1);
                    change(high, limit, year[b] + depth[b] + shift, 1);
                }
                held += to - from;
            }
        }
        for (int k = first; k < first + size[head]; k++) {
            int b = order[k];
            change(low, limit, year[b] - depth[b] + shift, -1);
            change(high, limit, year[b] + depth[b] + shift, -1);
        }
    }
    for (int v = n; v > 1; v--) answer[parent[v]] += answer[v];
    for (int i = 0; i < n; i++) out[i] = answer[i + 1];
    free(depth); free(size); free(heavy); free(child); free(sibling); free(start); free(freeAt); free(order);
    free(low); free(high); free(answer);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* parent = (int*)calloc(n + 1, sizeof(int));
    int* year = (int*)calloc(n + 1, sizeof(int));
    long long* out = (long long*)malloc(n * sizeof(long long));
    for (int i = 2; i <= n; i++) scanf("%d", &parent[i]);
    for (int i = 1; i <= n; i++) scanf("%d", &year[i]);
    far_enough_pairs(n, parent, year, out);
    for (int i = 0; i < n; i++) printf("%lld%c", out[i], i + 1 < n ? ' ' : '\n');
    return 0;
}
