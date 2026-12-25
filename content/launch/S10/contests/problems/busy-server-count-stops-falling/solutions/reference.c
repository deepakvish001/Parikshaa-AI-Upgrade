#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* to[1..n] is the next server, to[0] is unused. Writes t and busy. */
void steady_moment(int n, const int* to, int* t, int* busy) {
    int* pointed = (int*)calloc(n + 1, sizeof(int));
    int* queue = (int*)malloc(n * sizeof(int));
    for (int v = 1; v <= n; v++) pointed[to[v]]++;
    int tail = 0, head = 0, rounds = 0;
    for (int v = 1; v <= n; v++)
        if (pointed[v] == 0) queue[tail++] = v;
    while (head < tail) {
        rounds++;
        int end = tail;
        while (head < end) {
            int u = to[queue[head++]];
            if (--pointed[u] == 0) queue[tail++] = u;
        }
    }
    *t = rounds;
    *busy = n - tail;
    free(pointed);
    free(queue);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* to = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &to[i]);
    int t, busy;
    steady_moment(n, to, &t, &busy);
    printf("%d %d\n", t, busy);
    free(to);
    return 0;
}
