#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* t[i] is the time of room i + 1; rule i is u[i] before v[i]. Fill spare[0..n-1]. */
void spare_hours(int n, const long long* t, int m, const int* u, const int* v, long long* spare) {
    int* head = (int*)calloc(n + 1, sizeof(int));
    int* link = (int*)calloc(m + 1, sizeof(int));
    int* waiting = (int*)calloc(n + 1, sizeof(int));
    int* order = (int*)malloc((n + 1) * sizeof(int));
    long long* start = (long long*)calloc(n + 1, sizeof(long long));
    long long* end = (long long*)calloc(n + 1, sizeof(long long));
    int len = 0;
    long long total = 0;
    for (int i = 0; i < m; i++) {
        link[i + 1] = head[u[i]];
        head[u[i]] = i + 1;
        waiting[v[i]]++;
    }
    for (int i = 1; i <= n; i++)
        if (waiting[i] == 0) order[len++] = i;
    for (int i = 0; i < len; i++) {
        int room = order[i];
        long long done = start[room] + t[room - 1];
        if (done > total) total = done;
        for (int e = head[room]; e; e = link[e]) {
            int w = v[e - 1];
            if (done > start[w]) start[w] = done;
            if (--waiting[w] == 0) order[len++] = w;
        }
    }
    for (int i = 1; i <= n; i++) end[i] = total;
    for (int i = n - 1; i >= 0; i--) {
        int room = order[i];
        for (int e = head[room]; e; e = link[e]) {
            int w = v[e - 1];
            if (end[w] - t[w - 1] < end[room]) end[room] = end[w] - t[w - 1];
        }
        spare[room - 1] = end[room] - t[room - 1] - start[room];
    }
    free(head); free(link); free(waiting); free(order); free(start); free(end);
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    long long* t = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld", &t[i]);
    int* u = (int*)malloc((m + 1) * sizeof(int));
    int* v = (int*)malloc((m + 1) * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d", &u[i], &v[i]);
    long long* spare = (long long*)calloc(n, sizeof(long long));
    spare_hours(n, t, m, u, v, spare);
    for (int i = 0; i < n; i++) printf("%lld ", spare[i]);
    printf("\n");
    return 0;
}
