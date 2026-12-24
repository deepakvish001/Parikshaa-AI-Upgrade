#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* road i joins a[i] and b[i]. Return the fewest minutes, or -1. */
int fewest_minutes(int n, int m, const int* a, const int* b, int s, int h) {
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* nxt = (int*)malloc((2 * m + 1) * sizeof(int));
    int* to = (int*)malloc((2 * m + 1) * sizeof(int));
    int* d = (int*)malloc((n + 1) * sizeof(int));
    int* queue = (int*)malloc((n + 1) * sizeof(int));
    for (int i = 0; i <= n; i++) head[i] = d[i] = -1;
    for (int i = 0; i < m; i++) {
        to[2 * i] = b[i]; nxt[2 * i] = head[a[i]]; head[a[i]] = 2 * i;
        to[2 * i + 1] = a[i]; nxt[2 * i + 1] = head[b[i]]; head[b[i]] = 2 * i + 1;
    }
    d[s] = 0;
    queue[0] = s;
    int tail = 1;
    for (int at = 0; at < tail; at++) {
        int u = queue[at];
        for (int e = head[u]; e >= 0; e = nxt[e]) {
            int v = to[e];
            if (d[v] < 0) {
                d[v] = d[u] + 1;
                queue[tail++] = v;
            }
        }
    }
    int result = (d[1] < 0 || d[h] < 0) ? -1 : d[1] + d[h];
    free(head); free(nxt); free(to); free(d); free(queue);
    return result;
}

int main(void) {
    int n, m, s, h;
    if (scanf("%d %d %d %d", &n, &m, &s, &h) != 4) return 0;
    int* a = (int*)malloc((m + 1) * sizeof(int));
    int* b = (int*)malloc((m + 1) * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d", &a[i], &b[i]);
    printf("%d\n", fewest_minutes(n, m, a, b, s, h));
    free(a);
    free(b);
    return 0;
}
