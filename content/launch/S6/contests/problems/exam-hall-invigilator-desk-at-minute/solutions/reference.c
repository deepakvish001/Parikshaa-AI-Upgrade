#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Aisle i joins desks a[i] and b[i]. Writes the possible desks into result in increasing order and returns their number. */
int possible_desks(int n, int s, long long t, int m, const int* a, const int* b, int* result) {
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* next = (int*)malloc((2 * m + 1) * sizeof(int));
    for (int v = 0; v <= n; v++) head[v] = -1;
    for (int e = 0; e < 2 * m; e++) {
        int from = e % 2 == 0 ? a[e / 2] : b[e / 2];
        next[e] = head[from];
        head[from] = e;
    }
    int count = 0;
    if (t == 0 || head[s] >= 0) {
        int* best = (int*)malloc(2 * (size_t)(n + 1) * sizeof(int));
        int* queue = (int*)malloc(2 * (size_t)(n + 1) * sizeof(int));
        for (int i = 0; i < 2 * (n + 1); i++) best[i] = -1;
        int size = 0;
        best[2 * s] = 0;
        queue[size++] = 2 * s;
        for (int at = 0; at < size; at++) {
            int v = queue[at] / 2, odd = queue[at] % 2;
            int steps = best[queue[at]] + 1;
            for (int e = head[v]; e >= 0; e = next[e]) {
                int u = e % 2 == 0 ? b[e / 2] : a[e / 2];
                int state = 2 * u + 1 - odd;
                if (best[state] < 0) {
                    best[state] = steps;
                    queue[size++] = state;
                }
            }
        }
        int wanted = (int)(t % 2);
        for (int v = 1; v <= n; v++)
            if (best[2 * v + wanted] >= 0 && best[2 * v + wanted] <= t) result[count++] = v;
        free(best);
        free(queue);
    }
    free(head);
    free(next);
    return count;
}

int main(void) {
    int n, m, s;
    long long t;
    if (scanf("%d %d %d %lld", &n, &m, &s, &t) != 4) return 0;
    int* a = (int*)malloc((m + 1) * sizeof(int));
    int* b = (int*)malloc((m + 1) * sizeof(int));
    int* result = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d", &a[i], &b[i]);
    int count = possible_desks(n, s, t, m, a, b, result);
    printf("%d\n", count);
    for (int i = 0; i < count; i++) printf("%d%c", result[i], i + 1 < count ? ' ' : '\n');
    free(a);
    free(b);
    free(result);
    return 0;
}
