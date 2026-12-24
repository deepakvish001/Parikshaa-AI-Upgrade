#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* The ferry u[i] -> v[i] is cancelled. Writes D, the islands at D and the islands not reached into answer. */
void farthest_islands(int n, int m, const int* u, const int* v, int s, int* answer) {
    int* head = malloc((n + 1) * sizeof(int));
    int* nxt = malloc((m + 1) * sizeof(int));
    int* rides = calloc(n + 1, sizeof(int));
    int* mark = calloc(n + 1, sizeof(int));
    int* waiting = malloc((n + 1) * sizeof(int));
    int* order = malloc((n + 1) * sizeof(int));
    int count = 0, size = 1;
    for (int i = 0; i <= n; i++) head[i] = -1;
    for (int i = 0; i < m; i++) {
        nxt[i] = head[u[i]];
        head[u[i]] = i;
    }
    for (int c = 1; c <= n; c++)
        if (c != s) waiting[count++] = c;
    order[0] = s;
    for (int at = 0; at < size; at++) {
        int x = order[at];
        for (int k = head[x]; k >= 0; k = nxt[k]) mark[v[k]] = x;
        int left = 0;
        for (int i = 0; i < count; i++) {
            int y = waiting[i];
            if (mark[y] == x) {
                waiting[left++] = y;
            } else {
                rides[y] = rides[x] + 1;
                order[size++] = y;
            }
        }
        count = left;
    }
    int top = rides[order[size - 1]], at_top = 0;
    for (int i = 0; i < size; i++)
        if (rides[order[i]] == top) at_top++;
    answer[0] = top;
    answer[1] = at_top;
    answer[2] = n - size;
    free(head); free(nxt); free(rides); free(mark); free(waiting); free(order);
}

int main(void) {
    int n, m, s;
    if (scanf("%d %d %d", &n, &m, &s) != 3) return 0;
    int* u = malloc((m + 1) * sizeof(int));
    int* v = malloc((m + 1) * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d", &u[i], &v[i]);
    int answer[3];
    farthest_islands(n, m, u, v, s, answer);
    printf("%d %d %d\n", answer[0], answer[1], answer[2]);
    free(u); free(v);
    return 0;
}
