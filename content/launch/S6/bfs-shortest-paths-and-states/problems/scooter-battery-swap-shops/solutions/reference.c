#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* lane i joins x[i] and y[i]. Return the fewest minutes with a battery of b units, or -1. */
int fewest_minutes(int n, int m, const int* x, const int* y, int k, const int* shops, int b) {
    int w = b + 1, states = (n + 1) * w;
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* nxt = (int*)malloc((2 * m + 1) * sizeof(int));
    int* to = (int*)malloc((2 * m + 1) * sizeof(int));
    char* shop = (char*)calloc(n + 1, 1);
    int* d = (int*)malloc(states * sizeof(int));
    int* queue = (int*)malloc(states * sizeof(int));
    for (int i = 0; i <= n; i++) head[i] = -1;
    for (int i = 0; i < k; i++) shop[shops[i]] = 1;
    for (int i = 0; i < states; i++) d[i] = -1;
    for (int i = 0; i < m; i++) {
        to[2 * i] = y[i]; nxt[2 * i] = head[x[i]]; head[x[i]] = 2 * i;
        to[2 * i + 1] = x[i]; nxt[2 * i + 1] = head[y[i]]; head[y[i]] = 2 * i + 1;
    }
    int start = w + b, tail = 1, result = -1;
    d[start] = 0;
    queue[0] = start;
    for (int at = 0; at < tail && result < 0; at++) {
        int state = queue[at], u = state / w, units = state % w;
        if (u == n) result = d[state];
        if (units > 0)
            for (int e = head[u]; e >= 0; e = nxt[e]) {
                int s = to[e] * w + units - 1;
                if (d[s] < 0) {
                    d[s] = d[state] + 1;
                    queue[tail++] = s;
                }
            }
        if (shop[u] && d[u * w + b] < 0) {
            d[u * w + b] = d[state] + 1;
            queue[tail++] = u * w + b;
        }
    }
    free(head); free(nxt); free(to); free(shop); free(d); free(queue);
    return result;
}

int main(void) {
    int n, m, k, b;
    if (scanf("%d %d %d %d", &n, &m, &k, &b) != 4) return 0;
    int* shops = (int*)malloc((k + 1) * sizeof(int));
    for (int i = 0; i < k; i++) scanf("%d", &shops[i]);
    int* x = (int*)malloc((m + 1) * sizeof(int));
    int* y = (int*)malloc((m + 1) * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d", &x[i], &y[i]);
    printf("%d\n", fewest_minutes(n, m, x, y, k, shops, b));
    free(shops); free(x); free(y);
    return 0;
}
