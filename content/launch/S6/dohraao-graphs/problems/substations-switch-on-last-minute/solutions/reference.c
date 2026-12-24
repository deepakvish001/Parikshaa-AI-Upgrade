#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int grid_ready(int n, const int* t, int m, const int* ru, const int* rv) {
    int* head = (int*)malloc(n * sizeof(int));
    int* nxt = (int*)malloc((m + 1) * sizeof(int));
    int* waits = (int*)calloc(n, sizeof(int));
    int* start = (int*)calloc(n, sizeof(int));
    int* queue = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) head[i] = -1;
    for (int i = 0; i < m; i++) {
        int u = ru[i] - 1;
        nxt[i] = head[u];
        head[u] = i;
        waits[rv[i] - 1]++;
    }
    int size = 0, last = 0;
    for (int i = 0; i < n; i++)
        if (waits[i] == 0) queue[size++] = i;
    for (int h = 0; h < size; h++) {
        int u = queue[h];
        int done = start[u] + t[u];
        if (done > last) last = done;
        for (int e = head[u]; e >= 0; e = nxt[e]) {
            int v = rv[e] - 1;
            if (done > start[v]) start[v] = done;
            if (--waits[v] == 0) queue[size++] = v;
        }
    }
    free(head);
    free(nxt);
    free(waits);
    free(start);
    free(queue);
    return size == n ? last : -1;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* t = (int*)malloc(n * sizeof(int));
    int* ru = (int*)malloc((m + 1) * sizeof(int));
    int* rv = (int*)malloc((m + 1) * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &t[i]);
    for (int i = 0; i < m; i++) scanf("%d %d", &ru[i], &rv[i]);
    printf("%d\n", grid_ready(n, t, m, ru, rv));
    free(t);
    free(ru);
    free(rv);
    return 0;
}
