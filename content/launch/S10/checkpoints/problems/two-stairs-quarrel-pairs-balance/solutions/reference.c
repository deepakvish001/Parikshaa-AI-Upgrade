#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Pair i is u[i], v[i]. Returns the smallest difference, or -1. */
int best_balance(int n, int m, const int* u, const int* v) {
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* next = (int*)malloc((2 * m + 1) * sizeof(int));
    int* to = (int*)malloc((2 * m + 1) * sizeof(int));
    int* side = (int*)calloc(n + 1, sizeof(int));
    int* times = (int*)calloc(n + 1, sizeof(int));
    int* group = (int*)malloc((n + 1) * sizeof(int));
    for (int i = 0; i <= n; i++) head[i] = -1;
    for (int i = 0; i < m; i++) {
        to[2 * i] = v[i];
        next[2 * i] = head[u[i]];
        head[u[i]] = 2 * i;
        to[2 * i + 1] = u[i];
        next[2 * i + 1] = head[v[i]];
        head[v[i]] = 2 * i + 1;
    }
    for (int start = 1; start <= n; start++) {
        if (side[start]) continue;
        side[start] = 1;
        group[0] = start;
        int size = 1, lean = 0;
        for (int at = 0; at < size; at++) {
            int x = group[at];
            lean += side[x];
            for (int e = head[x]; e >= 0; e = next[e]) {
                int w = to[e];
                if (!side[w]) {
                    side[w] = -side[x];
                    group[size++] = w;
                } else if (side[w] == side[x]) {
                    return -1;
                }
            }
        }
        times[abs(lean)]++;
    }
    char* reach = (char*)calloc(n + 1, 1);
    reach[0] = 1;
    int total = 0;
    for (int value = 1; value <= n; value++) {
        int left = times[value];
        for (int pack = 1; left > 0; pack *= 2) {
            int take = pack < left ? pack : left, item = take * value;
            total += item;
            for (int s = total; s >= item; s--) reach[s] |= reach[s - item];
            left -= take;
        }
    }
    int x = total / 2;
    while (!reach[x]) x--;
    free(head);
    free(next);
    free(to);
    free(side);
    free(times);
    free(group);
    free(reach);
    return total - 2 * x;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* u = (int*)malloc((m + 1) * sizeof(int));
    int* v = (int*)malloc((m + 1) * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d", &u[i], &v[i]);
    printf("%d\n", best_balance(n, m, u, v));
    free(u);
    free(v);
    return 0;
}
