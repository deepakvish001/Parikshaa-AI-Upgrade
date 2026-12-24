#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* route i joins a[i] and b[i]. Return the earliest good hour on island n, or -1. */
int earliest_hour(int n, int m, const int* a, const int* b, int k) {
    int states = (n + 1) * k;
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* nxt = (int*)malloc((2 * m + 1) * sizeof(int));
    int* to = (int*)malloc((2 * m + 1) * sizeof(int));
    int* d = (int*)malloc(states * sizeof(int));
    int* queue = (int*)malloc(states * sizeof(int));
    for (int i = 0; i <= n; i++) head[i] = -1;
    for (int i = 0; i < states; i++) d[i] = -1;
    for (int i = 0; i < m; i++) {
        to[2 * i] = b[i]; nxt[2 * i] = head[a[i]]; head[a[i]] = 2 * i;
        to[2 * i + 1] = a[i]; nxt[2 * i + 1] = head[b[i]]; head[b[i]] = 2 * i + 1;
    }
    d[k] = 0;
    queue[0] = k;
    int tail = 1;
    for (int at = 0; at < tail; at++) {
        int state = queue[at], u = state / k, nr = (state % k + 1) % k;
        for (int e = head[u]; e >= 0; e = nxt[e]) {
            int to_state = to[e] * k + nr;
            if (d[to_state] < 0) {
                d[to_state] = d[state] + 1;
                queue[tail++] = to_state;
            }
        }
    }
    int result = d[n * k];
    free(head); free(nxt); free(to); free(d); free(queue);
    return result;
}

int main(void) {
    int n, m, k;
    if (scanf("%d %d %d", &n, &m, &k) != 3) return 0;
    int* a = (int*)malloc((m + 1) * sizeof(int));
    int* b = (int*)malloc((m + 1) * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d", &a[i], &b[i]);
    printf("%d\n", earliest_hour(n, m, a, b, k));
    free(a); free(b);
    return 0;
}
