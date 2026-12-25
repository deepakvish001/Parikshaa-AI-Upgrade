#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* order is the tokens as they arrive. Writes one answer per pair (a[j], b[j]) into result. */
void thread_steps(int n, const int* order, int q, const int* a, const int* b, int* result) {
    int* place = (int*)malloc(1000001 * sizeof(int));
    for (int token = 0; token <= 1000000; token++) place[token] = -1;
    for (int i = 0; i < n; i++) place[order[i]] = i;
    int* before = (int*)malloc(n * sizeof(int));
    int* after = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) before[i] = after[i] = -1;
    int last = -1;
    for (int token = 1; token <= 1000000; token++) {
        int i = place[token];
        if (i < 0) continue;
        before[i] = last;
        if (last >= 0) after[last] = i;
        last = i;
    }
    int* up = (int*)calloc(16 * (size_t)n, sizeof(int));
    for (int i = n - 1; i > 0; i--) {
        int low = before[i], high = after[i];
        up[i] = low > high ? low : high;
        if (low >= 0) after[low] = high;
        if (high >= 0) before[high] = low;
    }
    int* depth = (int*)calloc(n, sizeof(int));
    for (int i = 1; i < n; i++) depth[i] = depth[up[i]] + 1;
    for (int level = 1; level < 16; level++)
        for (int i = 0; i < n; i++) up[level * n + i] = up[(level - 1) * n + up[(level - 1) * n + i]];
    for (int j = 0; j < q; j++) {
        int u = place[a[j]], v = place[b[j]];
        int total = depth[u] + depth[v];
        if (depth[u] < depth[v]) {
            int t = u;
            u = v;
            v = t;
        }
        int gap = depth[u] - depth[v];
        for (int level = 0; level < 16; level++)
            if (gap >> level & 1) u = up[level * n + u];
        if (u != v) {
            for (int level = 15; level >= 0; level--)
                if (up[level * n + u] != up[level * n + v]) {
                    u = up[level * n + u];
                    v = up[level * n + v];
                }
            u = up[u];
        }
        result[j] = total - 2 * depth[u];
    }
    free(place);
    free(before);
    free(after);
    free(up);
    free(depth);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* order = (int*)malloc(n * sizeof(int));
    int* a = (int*)malloc(q * sizeof(int));
    int* b = (int*)malloc(q * sizeof(int));
    int* result = (int*)malloc(q * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &order[i]);
    for (int j = 0; j < q; j++) scanf("%d %d", &a[j], &b[j]);
    thread_steps(n, order, q, a, b, result);
    for (int j = 0; j < q; j++) printf("%d\n", result[j]);
    free(order);
    free(a);
    free(b);
    free(result);
    return 0;
}
