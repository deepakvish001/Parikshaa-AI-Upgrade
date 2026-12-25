#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Road i joins eu[i] and ev[i]. Writes the best stops (one or two) in increasing order into out and returns how many. */
int best_depots(int n, const int* eu, const int* ev, int* out) {
    int* degree = (int*)calloc((size_t)n + 2, sizeof(int));
    int* start = (int*)calloc((size_t)n + 2, sizeof(int));
    int* to = (int*)malloc((size_t)(2 * n) * sizeof(int));
    int* queue = (int*)malloc((size_t)(n + 1) * sizeof(int));
    for (int i = 0; i < n - 1; i++) {
        degree[eu[i]]++;
        degree[ev[i]]++;
    }
    for (int v = 1; v <= n; v++) start[v + 1] = start[v] + degree[v];
    int* fill = (int*)calloc((size_t)n + 2, sizeof(int));
    for (int i = 0; i < n - 1; i++) {
        int u = eu[i], v = ev[i];
        to[start[u] + fill[u]++] = v;
        to[start[v] + fill[v]++] = u;
    }
    int head = 0, tail = 0;
    for (int v = 1; v <= n; v++)
        if (degree[v] <= 1) queue[tail++] = v;
    int remain = n;
    while (remain > 2) {
        int end = tail;
        remain -= end - head;
        for (; head < end; head++) {
            int v = queue[head];
            for (int j = start[v]; j < start[v + 1]; j++) {
                int u = to[j];
                if (--degree[u] == 1) queue[tail++] = u;
            }
        }
    }
    int len = 0;
    for (; head < tail; head++) out[len++] = queue[head];
    if (len == 2 && out[0] > out[1]) {
        int t = out[0];
        out[0] = out[1];
        out[1] = t;
    }
    free(degree);
    free(start);
    free(to);
    free(queue);
    free(fill);
    return len;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* eu = (int*)calloc((size_t)n, sizeof(int));
    int* ev = (int*)calloc((size_t)n, sizeof(int));
    for (int i = 0; i < n - 1; i++) {
        if (scanf("%d %d", &eu[i], &ev[i]) != 2) return 0;
    }
    int out[2];
    int len = best_depots(n, eu, ev, out);
    for (int i = 0; i < len; i++) printf("%d ", out[i]);
    printf("\n");
    return 0;
}
