#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* door i joins a[i] and b[i]; kind[i] is the art of room i (0 = none). Return the fewest doors, or -1. */
int fewest_doors(int n, int m, const int* a, const int* b, const int* kind, int k) {
    int states = (n + 1) * 256;
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* nxt = (int*)malloc((2 * m + 1) * sizeof(int));
    int* to = (int*)malloc((2 * m + 1) * sizeof(int));
    int* bit = (int*)calloc(n + 1, sizeof(int));
    int* d = (int*)malloc(states * sizeof(int));
    int* queue = (int*)malloc(states * sizeof(int));
    for (int i = 0; i <= n; i++) head[i] = -1;
    for (int i = 1; i <= n; i++)
        if (kind[i]) bit[i] = 1 << (kind[i] - 1);
    for (int i = 0; i < states; i++) d[i] = -1;
    for (int i = 0; i < m; i++) {
        to[2 * i] = b[i]; nxt[2 * i] = head[a[i]]; head[a[i]] = 2 * i;
        to[2 * i + 1] = a[i]; nxt[2 * i + 1] = head[b[i]]; head[b[i]] = 2 * i + 1;
    }
    int start = 256 + bit[1], tail = 1, result = -1;
    d[start] = 0;
    queue[0] = start;
    for (int at = 0; at < tail && result < 0; at++) {
        int state = queue[at], u = state / 256, seen = state % 256, ones = 0;
        for (int x = seen; x; x &= x - 1) ones++;
        if (u == n && ones >= k) result = d[state];
        for (int e = head[u]; e >= 0; e = nxt[e]) {
            int v = to[e], to_state = v * 256 + (seen | bit[v]);
            if (d[to_state] < 0) {
                d[to_state] = d[state] + 1;
                queue[tail++] = to_state;
            }
        }
    }
    free(head); free(nxt); free(to); free(bit); free(d); free(queue);
    return result;
}

int main(void) {
    int n, m, k;
    if (scanf("%d %d %d", &n, &m, &k) != 3) return 0;
    int* kind = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &kind[i]);
    int* a = (int*)malloc((m + 1) * sizeof(int));
    int* b = (int*)malloc((m + 1) * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d", &a[i], &b[i]);
    printf("%d\n", fewest_doors(n, m, a, b, kind, k));
    free(kind); free(a); free(b);
    return 0;
}
