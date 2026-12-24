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
static int order_for(int n, const int* u, const int* v, int k, int* order) {
    int* head = (int*)calloc(n + 1, sizeof(int));
    int* link = (int*)calloc(k + 1, sizeof(int));
    int* waiting = (int*)calloc(n + 1, sizeof(int));
    int* ready = (int*)malloc((n + 1) * sizeof(int));
    int len = 0, done = 0;
    for (int i = 0; i < k; i++) {
        link[i + 1] = head[u[i]];
        head[u[i]] = i + 1;
        waiting[v[i]]++;
    }
    for (int x = 1; x <= n; x++)
        if (waiting[x] == 0) heap_push(ready, &len, x);
    while (len > 0) {
        int spot = heap_pop(ready, &len);
        order[done++] = spot;
        for (int e = head[spot]; e; e = link[e])
            if (--waiting[v[e - 1]] == 0) heap_push(ready, &len, v[e - 1]);
    }
    free(head); free(link); free(waiting); free(ready);
    return done;
}
/* rule i is u[i] before v[i]. Return k and fill order[0..n-1]. */
int longest_prefix(int n, int m, const int* u, const int* v, int* order) {
    int low = 0, high = m;
    while (low < high) {
        int mid = (low + high + 1) / 2;
        if (order_for(n, u, v, mid, order) == n) low = mid;
        else high = mid - 1;
    }
    order_for(n, u, v, low, order);
    return low;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* u = (int*)malloc((m + 1) * sizeof(int));
    int* v = (int*)malloc((m + 1) * sizeof(int));
    int* order = (int*)calloc(n, sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d", &u[i], &v[i]);
    printf("%d\n", longest_prefix(n, m, u, v, order));
    for (int i = 0; i < n; i++) printf("%d ", order[i]);
    printf("\n");
    return 0;
}
