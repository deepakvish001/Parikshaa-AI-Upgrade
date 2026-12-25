#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* parent and value are 1-indexed. Writes the total and the levels of rooms 1..n into the two arrays from index 0. */
void open_levels(int n, const int* parent, const int* value, long long* out_total, int* out_levels) {
    int* height = (int*)malloc((n + 1) * sizeof(int));
    int* tall = (int*)calloc(n + 1, sizeof(int));
    int* head = (int*)calloc(n + 1, sizeof(int));
    int* nxt = (int*)calloc(n + 1, sizeof(int));
    int* base = (int*)calloc(n + 1, sizeof(int));
    for (int v = 1; v <= n; v++) height[v] = 1;
    for (int v = n; v > 1; v--) {
        int p = parent[v];
        nxt[v] = head[p];
        head[p] = v;
        if (height[v] + 1 > height[p]) { height[p] = height[v] + 1; tall[p] = v; }
    }
    int used = 0;
    for (int v = 1; v <= n; v++) {
        if (v > 1 && tall[parent[v]] == v) base[v] = base[parent[v]];
        else { base[v] = used; used += height[v]; }
    }
    long long* total = (long long*)calloc(n, sizeof(long long));
    long long* best = (long long*)calloc(n, sizeof(long long));
    int* levels = (int*)calloc(n, sizeof(int));
    for (int v = n; v >= 1; v--) {
        int start = base[v], top = start + height[v] - 1, changed = 0;
        for (int c = head[v]; c; c = nxt[c]) {
            if (c == tall[v]) continue;
            int h = height[c], other = base[c] + h - 1;
            for (int t = 0; t < h; t++) total[top - 1 - t] += total[other - t];
            if (h > changed) changed = h;
        }
        for (int i = top - changed; i < top; i++) {
            if (i > start && best[i - 1] > 0) {
                best[i] = total[i] + best[i - 1];
                levels[i] = levels[i - 1] + 1;
            } else {
                best[i] = total[i];
                levels[i] = 1;
            }
        }
        total[top] = value[v];
        long long deeper = top > start ? best[top - 1] : 0;
        best[top] = value[v] + (deeper > 0 ? deeper : 0);
        levels[top] = deeper > 0 ? levels[top - 1] + 1 : 1;
        out_total[v - 1] = best[top];
        out_levels[v - 1] = levels[top];
    }
    free(height); free(tall); free(head); free(nxt); free(base); free(total); free(best); free(levels);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* parent = (int*)calloc(n + 1, sizeof(int));
    int* value = (int*)calloc(n + 1, sizeof(int));
    long long* total = (long long*)malloc(n * sizeof(long long));
    int* levels = (int*)malloc(n * sizeof(int));
    for (int i = 2; i <= n; i++) scanf("%d", &parent[i]);
    for (int i = 1; i <= n; i++) scanf("%d", &value[i]);
    open_levels(n, parent, value, total, levels);
    for (int i = 0; i < n; i++) printf("%lld %d\n", total[i], levels[i]);
    return 0;
}
