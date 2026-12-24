#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* route i joins a[i] and b[i]. Return the smallest distance, or -1. */
int closest_counters(int n, int m, const int* a, const int* b, int k, const int* counters) {
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* nxt = (int*)malloc((2 * m + 1) * sizeof(int));
    int* to = (int*)malloc((2 * m + 1) * sizeof(int));
    int* d = (int*)malloc((n + 1) * sizeof(int));
    int* owner = (int*)calloc(n + 1, sizeof(int));
    int* queue = (int*)malloc((n + 1) * sizeof(int));
    for (int i = 0; i <= n; i++) head[i] = d[i] = -1;
    for (int i = 0; i < m; i++) {
        to[2 * i] = b[i]; nxt[2 * i] = head[a[i]]; head[a[i]] = 2 * i;
        to[2 * i + 1] = a[i]; nxt[2 * i + 1] = head[b[i]]; head[b[i]] = 2 * i + 1;
    }
    int tail = 0;
    for (int i = 0; i < k; i++) {
        int s = counters[i];
        d[s] = 0;
        owner[s] = s;
        queue[tail++] = s;
    }
    for (int at = 0; at < tail; at++) {
        int u = queue[at];
        for (int e = head[u]; e >= 0; e = nxt[e]) {
            int v = to[e];
            if (d[v] < 0) {
                d[v] = d[u] + 1;
                owner[v] = owner[u];
                queue[tail++] = v;
            }
        }
    }
    int best = -1;
    for (int i = 0; i < m; i++) {
        if (owner[a[i]] && owner[b[i]] && owner[a[i]] != owner[b[i]]) {
            int total = d[a[i]] + d[b[i]] + 1;
            if (best < 0 || total < best) best = total;
        }
    }
    free(head); free(nxt); free(to); free(d); free(owner); free(queue);
    return best;
}

int main(void) {
    int n, m, k;
    if (scanf("%d %d %d", &n, &m, &k) != 3) return 0;
    int* counters = (int*)malloc(k * sizeof(int));
    for (int i = 0; i < k; i++) scanf("%d", &counters[i]);
    int* a = (int*)malloc((m + 1) * sizeof(int));
    int* b = (int*)malloc((m + 1) * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d", &a[i], &b[i]);
    printf("%d\n", closest_counters(n, m, a, b, k, counters));
    free(counters); free(a); free(b);
    return 0;
}
