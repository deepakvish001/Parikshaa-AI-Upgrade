#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Fill counts with the number of lamps per second, set *dark, and return how many seconds there are. */
int lamps_per_second(int n, int m, const int* a, const int* b, int k, const int* chosen, int* counts, int* dark) {
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* nxt = (int*)malloc((2 * m + 1) * sizeof(int));
    int* to = (int*)malloc((2 * m + 1) * sizeof(int));
    int* queue = (int*)malloc((n + 1) * sizeof(int));
    char* lit = (char*)calloc(n + 1, 1);
    for (int i = 0; i <= n; i++) head[i] = -1;
    for (int i = 0; i < m; i++) {
        to[2 * i] = b[i]; nxt[2 * i] = head[a[i]]; head[a[i]] = 2 * i;
        to[2 * i + 1] = a[i]; nxt[2 * i + 1] = head[b[i]]; head[b[i]] = 2 * i + 1;
    }
    int tail = 0, at = 0, seconds = 0;
    for (int i = 0; i < k; i++) {
        lit[chosen[i]] = 1;
        queue[tail++] = chosen[i];
    }
    while (at < tail) {
        int end = tail;
        counts[seconds++] = end - at;
        while (at < end) {
            int u = queue[at++];
            for (int e = head[u]; e >= 0; e = nxt[e]) {
                if (!lit[to[e]]) {
                    lit[to[e]] = 1;
                    queue[tail++] = to[e];
                }
            }
        }
    }
    *dark = n - tail;
    free(head); free(nxt); free(to); free(queue); free(lit);
    return seconds;
}

int main(void) {
    int n, m, k;
    if (scanf("%d %d %d", &n, &m, &k) != 3) return 0;
    int* chosen = (int*)malloc(k * sizeof(int));
    for (int i = 0; i < k; i++) scanf("%d", &chosen[i]);
    int* a = (int*)malloc((m + 1) * sizeof(int));
    int* b = (int*)malloc((m + 1) * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d", &a[i], &b[i]);
    int* counts = (int*)malloc((n + 1) * sizeof(int));
    int dark;
    int seconds = lamps_per_second(n, m, a, b, k, chosen, counts, &dark);
    for (int i = 0; i < seconds; i++) printf("%s%d", i ? " " : "", counts[i]);
    printf("\n%d\n", dark);
    free(chosen); free(a); free(b); free(counts);
    return 0;
}
