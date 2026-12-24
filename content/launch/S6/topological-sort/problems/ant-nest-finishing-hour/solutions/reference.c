#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* t[i] is the time of room i + 1; rule i is u[i] before v[i]. Return the hour or -1. */
long long nest_ready_hour(int n, const long long* t, int m, const int* u, const int* v) {
    int* head = (int*)calloc(n + 1, sizeof(int));
    int* link = (int*)calloc(m + 1, sizeof(int));
    int* waiting = (int*)calloc(n + 1, sizeof(int));
    int* ready = (int*)malloc((n + 1) * sizeof(int));
    long long* start = (long long*)calloc(n + 1, sizeof(long long));
    int top = 0, done = 0;
    long long best = 0;
    for (int i = 0; i < m; i++) {
        link[i + 1] = head[u[i]];
        head[u[i]] = i + 1;
        waiting[v[i]]++;
    }
    for (int i = 1; i <= n; i++)
        if (waiting[i] == 0) ready[top++] = i;
    while (top > 0) {
        int room = ready[--top];
        long long end = start[room] + t[room - 1];
        done++;
        if (end > best) best = end;
        for (int e = head[room]; e; e = link[e]) {
            int w = v[e - 1];
            if (end > start[w]) start[w] = end;
            if (--waiting[w] == 0) ready[top++] = w;
        }
    }
    free(head); free(link); free(waiting); free(ready); free(start);
    return done == n ? best : -1;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    long long* t = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld", &t[i]);
    int* u = (int*)malloc((m + 1) * sizeof(int));
    int* v = (int*)malloc((m + 1) * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d", &u[i], &v[i]);
    printf("%lld\n", nest_ready_hour(n, t, m, u, v));
    return 0;
}
