#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void *a, const void *b) { return *(const int *)a - *(const int *)b; }

// parent[v] is the upper village of v. Day i lists cut[first[i] .. first[i+1]-1]. Write the counts into out.
void linked_counts(int n, const int *parent, int q, const int *first, const int *cut, int *out) {
    static int head[50005], nxt[50005], order[50005], stack[50005], tin[50005], size[50005], starts[50005];
    for (int v = 2; v <= n; v++) {
        nxt[v] = head[parent[v]];
        head[parent[v]] = v;
    }
    int top = 0, len = 0;
    stack[top++] = 1;
    while (top > 0) {
        int v = stack[--top];
        tin[v] = len;
        order[len++] = v;
        size[v] = 1;
        for (int c = head[v]; c != 0; c = nxt[c]) stack[top++] = c;
    }
    for (int i = n - 1; i > 0; i--) size[parent[order[i]]] += size[order[i]];
    for (int i = 0; i < q; i++) {
        int k = first[i + 1] - first[i];
        for (int j = 0; j < k; j++) starts[j] = tin[cut[first[i] + j]];
        qsort(starts, k, sizeof(int), by_value);
        int end = 0, total = 0;
        for (int j = 0; j < k; j++) {
            int t = starts[j];
            if (t >= end) {
                total += size[order[t]];
                end = t + size[order[t]];
            }
        }
        out[i] = n - total;
    }
}

int main(void) {
    static int parent[50005], first[50005], cut[50005], out[50005];
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    for (int v = 2; v <= n; v++) if (scanf("%d", &parent[v]) != 1) return 0;
    for (int i = 0; i < q; i++) {
        int k;
        if (scanf("%d", &k) != 1) return 0;
        first[i + 1] = first[i] + k;
        for (int j = first[i]; j < first[i + 1]; j++) if (scanf("%d", &cut[j]) != 1) return 0;
    }
    linked_counts(n, parent, q, first, cut, out);
    for (int i = 0; i < q; i++) printf("%d\n", out[i]);
    return 0;
}
