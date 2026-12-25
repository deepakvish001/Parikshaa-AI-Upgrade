#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static void offer(int room, int other, int d, int* length, int* best) {
    if (best[room] == 0 || d < length[room] || (d == length[room] && other < best[room])) {
        length[room] = d;
        best[room] = other;
    }
}
/* corridor i joins a[i] and b[i] with length w[i]. Return the number of partner pairs. */
int mutual_pairs(int n, int m, const int* a, const int* b, const int* w) {
    int* length = (int*)calloc(n + 1, sizeof(int));
    int* best = (int*)calloc(n + 1, sizeof(int));
    for (int i = 0; i < m; i++) {
        offer(a[i], b[i], w[i], length, best);
        offer(b[i], a[i], w[i], length, best);
    }
    int pairs = 0;
    for (int u = 1; u <= n; u++) {
        int v = best[u];
        if (v > u && best[v] == u) pairs++;
    }
    free(length);
    free(best);
    return pairs;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* a = (int*)malloc((m + 1) * sizeof(int));
    int* b = (int*)malloc((m + 1) * sizeof(int));
    int* w = (int*)malloc((m + 1) * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d %d", &a[i], &b[i], &w[i]);
    printf("%d\n", mutual_pairs(n, m, a, b, w));
    return 0;
}
