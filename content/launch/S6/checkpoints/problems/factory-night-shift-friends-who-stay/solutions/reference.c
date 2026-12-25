#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* friendship i joins a[i] and b[i]. Returns the evenings and writes how many remain. */
int night_shift(int n, int m, int k, const int* a, const int* b, int* remain) {
    int* first = (int*)calloc(n + 1, sizeof(int));
    int* next_edge = (int*)calloc(2 * m + 1, sizeof(int));
    int* to = (int*)calloc(2 * m + 1, sizeof(int));
    int* degree = (int*)calloc(n + 1, sizeof(int));
    int* queue = (int*)calloc(n + 1, sizeof(int));
    int edges = 0;
    for (int i = 0; i < m; i++) {
        to[++edges] = b[i]; next_edge[edges] = first[a[i]]; first[a[i]] = edges; degree[a[i]]++;
        to[++edges] = a[i]; next_edge[edges] = first[b[i]]; first[b[i]] = edges; degree[b[i]]++;
    }
    int tail = 0, head = 0, evenings = 0;
    for (int v = 1; v <= n; v++)
        if (degree[v] < k) queue[tail++] = v;
    while (head < tail) {
        int end = tail;
        evenings++;
        for (; head < end; head++)
            for (int e = first[queue[head]]; e; e = next_edge[e]) {
                int f = to[e];
                degree[f]--;
                if (degree[f] == k - 1) queue[tail++] = f;
            }
    }
    *remain = n - tail;
    free(first);
    free(next_edge);
    free(to);
    free(degree);
    free(queue);
    return evenings;
}

int main(void) {
    int n, m, k;
    if (scanf("%d %d %d", &n, &m, &k) != 3) return 0;
    int* a = (int*)malloc((m + 1) * sizeof(int));
    int* b = (int*)malloc((m + 1) * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d", &a[i], &b[i]);
    int remain;
    int evenings = night_shift(n, m, k, a, b, &remain);
    printf("%d %d\n", evenings, remain);
    return 0;
}
