#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the fewest rides from island 1 to island t, or -1. */
int fewest_rides(int n, int m, const int* u, const int* v, int t) {
    int* head = malloc((n + 1) * sizeof(int));
    int* nxt = malloc((2 * m + 1) * sizeof(int));
    int* to = malloc((2 * m + 1) * sizeof(int));
    int* rides = malloc((n + 1) * sizeof(int));
    int* order = malloc((n + 1) * sizeof(int));
    int e = 0, size = 1;
    for (int i = 0; i <= n; i++) head[i] = rides[i] = -1;
    for (int i = 0; i < m; i++) {
        to[e] = v[i]; nxt[e] = head[u[i]]; head[u[i]] = e++;
        to[e] = u[i]; nxt[e] = head[v[i]]; head[v[i]] = e++;
    }
    rides[1] = 0;
    order[0] = 1;
    for (int at = 0; at < size; at++) {
        int x = order[at];
        for (int k = head[x]; k >= 0; k = nxt[k])
            if (rides[to[k]] < 0) {
                rides[to[k]] = rides[x] + 1;
                order[size++] = to[k];
            }
    }
    int answer = rides[t];
    free(head); free(nxt); free(to); free(rides); free(order);
    return answer;
}

int main(void) {
    int n, m, t;
    if (scanf("%d %d %d", &n, &m, &t) != 3) return 0;
    int* u = malloc((m + 1) * sizeof(int));
    int* v = malloc((m + 1) * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d", &u[i], &v[i]);
    printf("%d\n", fewest_rides(n, m, u, v, t));
    free(u); free(v);
    return 0;
}
