#include <stdio.h>
#include <stdlib.h>
#include <string.h>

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
/* rule i says: gate u[i] before gate v[i]. Write the order into order[0..n-1]. */
void open_order(int n, int m, const int* u, const int* v, int* order) {
    int* head = (int*)calloc(n + 1, sizeof(int));
    int* link = (int*)calloc(m + 1, sizeof(int));
    int* waiting = (int*)calloc(n + 1, sizeof(int));
    int* ready = (int*)malloc((n + 1) * sizeof(int));
    int len = 0, done = 0;
    for (int i = 0; i < m; i++) {
        link[i + 1] = head[u[i]];
        head[u[i]] = i + 1;
        waiting[v[i]]++;
    }
    for (int g = 1; g <= n; g++)
        if (waiting[g] == 0) heap_push(ready, &len, g);
    while (len > 0) {
        int gate = heap_pop(ready, &len);
        order[done++] = gate;
        for (int e = head[gate]; e; e = link[e])
            if (--waiting[v[e - 1]] == 0) heap_push(ready, &len, v[e - 1]);
    }
    free(head); free(link); free(waiting); free(ready);
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* u = (int*)malloc((m + 1) * sizeof(int));
    int* v = (int*)malloc((m + 1) * sizeof(int));
    int* order = (int*)calloc(n, sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d", &u[i], &v[i]);
    open_order(n, m, u, v, order);
    for (int i = 0; i < n; i++) printf("%d ", order[i]);
    printf("\n");
    return 0;
}
