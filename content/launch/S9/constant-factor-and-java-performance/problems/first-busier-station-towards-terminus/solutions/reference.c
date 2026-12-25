#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* crowd[1..n]; track i joins a[i] and b[i]. Writes the helpers of stations 1..n into out[0..n-1]. */
void busier_station(int n, const int* crowd, const int* a, const int* b, int* out) {
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* nxt = (int*)malloc(2 * n * sizeof(int));
    int* to = (int*)malloc(2 * n * sizeof(int));
    int* up = (int*)calloc(n + 1, sizeof(int));
    int* path = (int*)calloc(n + 1, sizeof(int));
    int* place = (int*)calloc(n + 1, sizeof(int));
    int* old = (int*)calloc(n + 1, sizeof(int));
    int* length = (int*)calloc(n + 1, sizeof(int));
    int* todo = (int*)malloc((2 * n + 2) * sizeof(int));
    int edges = 0, top = 0, size = 0;
    for (int i = 0; i <= n; i++) head[i] = -1;
    for (int i = 0; i < n - 1; i++) {
        to[edges] = b[i]; nxt[edges] = head[a[i]]; head[a[i]] = edges++;
        to[edges] = a[i]; nxt[edges] = head[b[i]]; head[b[i]] = edges++;
    }
    todo[top++] = 1;
    while (top > 0) {
        int v = todo[--top];
        if (v < 0) {
            v = -v;
            path[place[v]] = old[v];
            size = length[v];
            continue;
        }
        int low = 0, high = size;
        while (low < high) {
            int mid = (low + high) / 2;
            if (crowd[path[mid]] > crowd[v]) low = mid + 1;
            else high = mid;
        }
        out[v - 1] = low ? path[low - 1] : 0;
        place[v] = low;
        old[v] = path[low];
        length[v] = size;
        path[low] = v;
        size = low + 1;
        todo[top++] = -v;
        for (int e = head[v]; e >= 0; e = nxt[e])
            if (to[e] != up[v]) {
                up[to[e]] = v;
                todo[top++] = to[e];
            }
    }
    free(head); free(nxt); free(to); free(up); free(path); free(place); free(old); free(length); free(todo);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* crowd = (int*)calloc(n + 1, sizeof(int));
    int* a = (int*)calloc(n, sizeof(int));
    int* b = (int*)calloc(n, sizeof(int));
    int* out = (int*)calloc(n, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &crowd[i]);
    for (int i = 0; i < n - 1; i++) scanf("%d %d", &a[i], &b[i]);
    busier_station(n, crowd, a, b, out);
    for (int i = 0; i < n; i++) printf("%d%c", out[i], i + 1 < n ? ' ' : '\n');
    free(crowd); free(a); free(b); free(out);
    return 0;
}
