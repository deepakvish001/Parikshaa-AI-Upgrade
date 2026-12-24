#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static const long long* g_start;

static int by_start(const void* x, const void* y) {
    long long p = g_start[*(const int*)x], q = g_start[*(const int*)y];
    return p < q ? -1 : p > q;
}

static int by_number(const void* x, const void* y) {
    return *(const int*)x - *(const int*)y;
}

/* job i takes d[i - 1] days; b[j] waits for a[j]. Writes the jobs on every longest chain and returns how many. */
int must_jobs(int n, const int* d, int m, const int* a, const int* b, int* found) {
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* nxt = (int*)malloc((m + 1) * sizeof(int));
    int* waiting = (int*)calloc(n + 1, sizeof(int));
    int* order = (int*)malloc((n + 1) * sizeof(int));
    int* critical = (int*)malloc((n + 1) * sizeof(int));
    long long* start = (long long*)calloc(n + 1, sizeof(long long));
    long long* tail = (long long*)calloc(n + 1, sizeof(long long));
    for (int i = 0; i <= n; i++) head[i] = -1;
    for (int i = 0; i < m; i++) {
        nxt[i] = head[a[i]];
        head[a[i]] = i;
        waiting[b[i]]++;
    }
    int size = 0;
    for (int u = 1; u <= n; u++)
        if (waiting[u] == 0) order[size++] = u;
    for (int at = 0; at < size; at++) {
        int u = order[at];
        for (int e = head[u]; e >= 0; e = nxt[e]) {
            int v = b[e];
            if (start[u] + d[u - 1] > start[v]) start[v] = start[u] + d[u - 1];
            if (--waiting[v] == 0) order[size++] = v;
        }
    }
    long long longest = 0;
    for (int at = n - 1; at >= 0; at--) {
        int u = order[at];
        for (int e = head[u]; e >= 0; e = nxt[e])
            if (tail[b[e]] > tail[u]) tail[u] = tail[b[e]];
        tail[u] += d[u - 1];
        if (start[u] + tail[u] > longest) longest = start[u] + tail[u];
    }
    int total = 0;
    for (int u = 1; u <= n; u++)
        if (start[u] + tail[u] == longest) critical[total++] = u;
    g_start = start;
    qsort(critical, total, sizeof(int), by_start);
    int count = 0;
    long long reach = 0;
    for (int i = 0; i < total; i++) {
        int u = critical[i];
        long long end = start[u] + d[u - 1];
        long long later = i + 1 < total ? start[critical[i + 1]] : longest;
        if (reach <= start[u] && end <= later) found[count++] = u;
        if (end > reach) reach = end;
    }
    qsort(found, count, sizeof(int), by_number);
    free(head);
    free(nxt);
    free(waiting);
    free(order);
    free(critical);
    free(start);
    free(tail);
    return count;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* d = (int*)malloc((n + 1) * sizeof(int));
    int* a = (int*)malloc((m + 1) * sizeof(int));
    int* b = (int*)malloc((m + 1) * sizeof(int));
    int* found = (int*)malloc((n + 1) * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &d[i]);
    for (int i = 0; i < m; i++) scanf("%d %d", &a[i], &b[i]);
    int count = must_jobs(n, d, m, a, b, found);
    printf("%d\n", count);
    for (int i = 0; i < count; i++) printf(i ? " %d" : "%d", found[i]);
    printf("\n");
    free(d);
    free(a);
    free(b);
    free(found);
    return 0;
}
