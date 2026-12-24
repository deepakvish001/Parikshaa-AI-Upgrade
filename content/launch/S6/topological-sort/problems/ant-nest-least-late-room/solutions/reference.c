#include <stdio.h>
#include <stdlib.h>
#include <string.h>

struct job { long long due; int room; };
static int by_due_down(const void* a, const void* b) {
    long long x = ((const struct job*)a)->due, y = ((const struct job*)b)->due;
    return x < y ? 1 : x > y ? -1 : 0;
}
static void heap_push(int* h, int* len, int x) {
    int i = (*len)++;
    while (i > 0 && h[(i - 1) / 2] > x) { h[i] = h[(i - 1) / 2]; i = (i - 1) / 2; }
    h[i] = x;
}
static int heap_pop(int* h, int* len) {
    int top = h[0], x = h[--(*len)], i = 0;
    for (;;) {
        int c = 2 * i + 1;
        if (c >= *len) break;
        if (c + 1 < *len && h[c + 1] < h[c]) c++;
        if (h[c] >= x) break;
        h[i] = h[c];
        i = c;
    }
    h[i] = x;
    return top;
}
/* t[i], d[i] belong to room i + 1; rule i is u[i] before v[i]. Return the value or -1. */
long long smallest_lateness(int n, const long long* t, const long long* d, int m, const int* u, const int* v) {
    struct job* jobs = (struct job*)malloc(n * sizeof(struct job));
    int* rank = (int*)malloc((n + 1) * sizeof(int));
    int* head = (int*)calloc(n + 1, sizeof(int));
    int* link = (int*)calloc(m + 1, sizeof(int));
    int* later = (int*)calloc(n + 1, sizeof(int));
    int* open = (int*)malloc((n + 1) * sizeof(int));
    long long hour = 0, worst = 0;
    int len = 0, placed = 0;
    for (int i = 0; i < n; i++) {
        jobs[i].due = d[i];
        jobs[i].room = i + 1;
        hour += t[i];
    }
    qsort(jobs, n, sizeof(struct job), by_due_down);
    for (int i = 0; i < n; i++) rank[jobs[i].room] = i;
    for (int i = 0; i < m; i++) {
        link[i + 1] = head[v[i]];
        head[v[i]] = i + 1;
        later[u[i]]++;
    }
    for (int i = 1; i <= n; i++)
        if (later[i] == 0) heap_push(open, &len, rank[i]);
    while (len > 0) {
        int room = jobs[heap_pop(open, &len)].room;
        if (hour - d[room - 1] > worst) worst = hour - d[room - 1];
        hour -= t[room - 1];
        placed++;
        for (int e = head[room]; e; e = link[e]) {
            int w = u[e - 1];
            if (--later[w] == 0) heap_push(open, &len, rank[w]);
        }
    }
    free(jobs); free(rank); free(head); free(link); free(later); free(open);
    return placed == n ? worst : -1;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    long long* t = (long long*)malloc(n * sizeof(long long));
    long long* d = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld", &t[i]);
    for (int i = 0; i < n; i++) scanf("%lld", &d[i]);
    int* u = (int*)malloc((m + 1) * sizeof(int));
    int* v = (int*)malloc((m + 1) * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d", &u[i], &v[i]);
    printf("%lld\n", smallest_lateness(n, t, d, m, u, v));
    return 0;
}
