#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int fewest_changes(int n, const int* heat, int m, const int* from, const int* to) {
    int* head = malloc(sizeof(int) * (n + 1));
    int* link = malloc(sizeof(int) * (m + 1));
    int* waiting = calloc(n + 1, sizeof(int));
    int* order = malloc(sizeof(int) * n);
    int* low = malloc(sizeof(int) * (n + 1));
    int* high = malloc(sizeof(int) * (n + 1));
    for (int j = 0; j <= n; j++) head[j] = -1;
    for (int k = 0; k < m; k++) {
        link[k] = head[from[k]];
        head[from[k]] = k;
        waiting[to[k]]++;
    }
    int size = 0;
    for (int j = 1; j <= n; j++) {
        if (waiting[j] == 0) order[size++] = j;
        low[j] = heat[j] == 1 ? 0 : 1;
        high[j] = heat[j] == 2 ? 0 : 1;
    }
    for (int at = 0; at < size; at++) {
        int job = order[at];
        for (int k = head[job]; k >= 0; k = link[k]) {
            int nxt = to[k];
            int step = heat[job] == heat[nxt] ? 0 : 1;
            if (low[job] + step > low[nxt]) low[nxt] = low[job] + step;
            if (high[job] + step > high[nxt]) high[nxt] = high[job] + step;
            if (--waiting[nxt] == 0) order[size++] = nxt;
        }
    }
    int a = 0, b = 0;
    for (int j = 1; j <= n; j++) {
        if (low[j] > a) a = low[j];
        if (high[j] > b) b = high[j];
    }
    free(head); free(link); free(waiting); free(order); free(low); free(high);
    if (size < n) return -1;
    return a < b ? a : b;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* heat = calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) if (scanf("%d", &heat[i]) != 1) return 0;
    int* from = malloc(sizeof(int) * (m + 1));
    int* to = malloc(sizeof(int) * (m + 1));
    for (int k = 0; k < m; k++) if (scanf("%d %d", &from[k], &to[k]) != 2) return 0;
    printf("%d\n", fewest_changes(n, heat, m, from, to));
    return 0;
}
