#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* job i takes d[i - 1] days; job b[j] waits for job a[j]. Returns the days needed for all jobs. */
long long finish_day(int n, const int* d, int m, const int* a, const int* b) {
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* nxt = (int*)malloc((m + 1) * sizeof(int));
    int* waiting = (int*)calloc(n + 1, sizeof(int));
    int* order = (int*)malloc((n + 1) * sizeof(int));
    long long* start = (long long*)calloc(n + 1, sizeof(long long));
    for (int i = 0; i <= n; i++) head[i] = -1;
    for (int i = 0; i < m; i++) {
        nxt[i] = head[a[i]];
        head[a[i]] = i;
        waiting[b[i]]++;
    }
    int size = 0;
    for (int u = 1; u <= n; u++)
        if (waiting[u] == 0) order[size++] = u;
    long long best = 0;
    for (int at = 0; at < size; at++) {
        int u = order[at];
        long long end = start[u] + d[u - 1];
        if (end > best) best = end;
        for (int e = head[u]; e >= 0; e = nxt[e]) {
            int v = b[e];
            if (end > start[v]) start[v] = end;
            if (--waiting[v] == 0) order[size++] = v;
        }
    }
    free(head);
    free(nxt);
    free(waiting);
    free(order);
    free(start);
    return best;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* d = (int*)malloc((n + 1) * sizeof(int));
    int* a = (int*)malloc((m + 1) * sizeof(int));
    int* b = (int*)malloc((m + 1) * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &d[i]);
    for (int i = 0; i < m; i++) scanf("%d %d", &a[i], &b[i]);
    printf("%lld\n", finish_day(n, d, m, a, b));
    free(d);
    free(a);
    free(b);
    return 0;
}
