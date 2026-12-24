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
/* need[i] is k of chest i + 1. Write the order and return how many chests open. */
int open_chests(int n, const int* need, int m, const int* u, const int* v, int* order) {
    int* head = (int*)calloc(n + 1, sizeof(int));
    int* link = (int*)calloc(m + 1, sizeof(int));
    int* left = (int*)calloc(n + 1, sizeof(int));
    int* ready = (int*)malloc((n + 1) * sizeof(int));
    int len = 0, done = 0;
    for (int i = 0; i < m; i++) {
        link[i + 1] = head[u[i]];
        head[u[i]] = i + 1;
    }
    for (int c = 1; c <= n; c++) {
        left[c] = need[c - 1];
        if (left[c] == 0) heap_push(ready, &len, c);
    }
    while (len > 0) {
        int chest = heap_pop(ready, &len);
        order[done++] = chest;
        for (int e = head[chest]; e; e = link[e])
            if (--left[v[e - 1]] == 0) heap_push(ready, &len, v[e - 1]);
    }
    free(head); free(link); free(left); free(ready);
    return done;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* need = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &need[i]);
    int* u = (int*)malloc((m + 1) * sizeof(int));
    int* v = (int*)malloc((m + 1) * sizeof(int));
    int* order = (int*)malloc((n + 1) * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d", &u[i], &v[i]);
    int done = open_chests(n, need, m, u, v, order);
    printf("%d\n", done);
    for (int i = 0; i < done; i++) printf("%d ", order[i]);
    if (done) printf("\n");
    return 0;
}
