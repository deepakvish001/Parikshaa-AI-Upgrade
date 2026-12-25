#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* channel i flows from a[i] to b[i]. Return the fewest coins, or -1. */
int fewest_coins(int n, int m, const int* a, const int* b) {
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* nxt = (int*)malloc((2 * m + 1) * sizeof(int));
    int* to = (int*)malloc((2 * m + 1) * sizeof(int));
    int* d = (int*)malloc((n + 1) * sizeof(int));
    int room = 4 * m + 4;
    int* line = (int*)malloc(2 * room * sizeof(int));
    for (int i = 0; i <= n; i++) head[i] = d[i] = -1;
    for (int i = 0; i < m; i++) {
        to[2 * i] = b[i]; nxt[2 * i] = head[a[i]]; head[a[i]] = 2 * i;
        to[2 * i + 1] = a[i]; nxt[2 * i + 1] = head[b[i]]; head[b[i]] = 2 * i + 1;
    }
    int front = room, back = room;
    line[back++] = 1;
    d[1] = 0;
    while (front < back) {
        int u = line[front++];
        for (int e = head[u]; e >= 0; e = nxt[e]) {
            int v = to[e], w = e & 1;
            if (d[v] < 0 || d[u] + w < d[v]) {
                d[v] = d[u] + w;
                if (w) line[back++] = v;
                else line[--front] = v;
            }
        }
    }
    int result = d[n];
    free(head); free(nxt); free(to); free(d); free(line);
    return result;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* a = (int*)malloc((m + 1) * sizeof(int));
    int* b = (int*)malloc((m + 1) * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d", &a[i], &b[i]);
    printf("%d\n", fewest_coins(n, m, a, b));
    free(a); free(b);
    return 0;
}
