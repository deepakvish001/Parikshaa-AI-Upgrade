#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* a, const void* b) {
    int x = *(const int*)a, y = *(const int*)b;
    return (x > y) - (x < y);
}
static int solve(int x, int n, const int* s, const int* from, const int* head, const int* next, int* total) {
    int far = -1000000000;
    total[1] = s[1] >= x ? 1 : -1;
    for (int v = 2; v <= n; v++) {
        int best = far;
        for (int k = head[v]; k >= 0; k = next[k]) if (total[from[k]] > best) best = total[from[k]];
        total[v] = best > far ? best + (s[v] >= x ? 1 : -1) : far;
    }
    return total[n];
}
/* s[i] is the spice of counter i (1-based); lane k goes from from[k] to to[k], from[k] < to[k].
   Returns the largest middle spice over trails from 1 to n, or -1. */
int best_middle(int n, const int* s, int m, const int* from, const int* to) {
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* next = (int*)malloc((m + 1) * sizeof(int));
    int* total = (int*)malloc((n + 1) * sizeof(int));
    int* levels = (int*)malloc(n * sizeof(int));
    for (int v = 0; v <= n; v++) head[v] = -1;
    for (int k = 0; k < m; k++) {
        next[k] = head[to[k]];
        head[to[k]] = k;
    }
    for (int i = 0; i < n; i++) levels[i] = s[i + 1];
    qsort(levels, n, sizeof(int), by_value);
    int answer = -1;
    if (solve(1, n, s, from, head, next, total) != -1000000000) {
        int low = 0, high = n - 1;
        while (low < high) {
            int mid = (low + high + 1) / 2;
            if (solve(levels[mid], n, s, from, head, next, total) > 0) low = mid;
            else high = mid - 1;
        }
        answer = levels[low];
    }
    free(head);
    free(next);
    free(total);
    free(levels);
    return answer;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* s = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &s[i]);
    int* from = (int*)malloc((m + 1) * sizeof(int));
    int* to = (int*)malloc((m + 1) * sizeof(int));
    for (int k = 0; k < m; k++) scanf("%d %d", &from[k], &to[k]);
    printf("%d\n", best_middle(n, s, m, from, to));
    free(s);
    free(from);
    free(to);
    return 0;
}
