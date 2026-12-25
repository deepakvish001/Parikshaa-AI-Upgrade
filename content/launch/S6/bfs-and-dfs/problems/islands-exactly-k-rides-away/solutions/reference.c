#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns how many islands need exactly k rides from island s. */
int islands_at_rides(int n, int m, const int* u, const int* v, int s, int k) {
    int* head = malloc((n + 1) * sizeof(int));
    int* nxt = malloc((2 * m + 1) * sizeof(int));
    int* to = malloc((2 * m + 1) * sizeof(int));
    int* rides = malloc((n + 1) * sizeof(int));
    int* order = malloc((n + 1) * sizeof(int));
    int e = 0, size = 1, total = 0;
    for (int i = 0; i <= n; i++) head[i] = rides[i] = -1;
    for (int i = 0; i < m; i++) {
        to[e] = v[i]; nxt[e] = head[u[i]]; head[u[i]] = e++;
        to[e] = u[i]; nxt[e] = head[v[i]]; head[v[i]] = e++;
    }
    rides[s] = 0;
    order[0] = s;
    for (int at = 0; at < size; at++) {
        int x = order[at];
        if (rides[x] == k) total++;
        for (int j = head[x]; j >= 0; j = nxt[j])
            if (rides[to[j]] < 0) {
                rides[to[j]] = rides[x] + 1;
                order[size++] = to[j];
            }
    }
    free(head); free(nxt); free(to); free(rides); free(order);
    return total;
}

int main(void) {
    int n, m, s, k;
    if (scanf("%d %d %d %d", &n, &m, &s, &k) != 4) return 0;
    int* u = malloc((m + 1) * sizeof(int));
    int* v = malloc((m + 1) * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d", &u[i], &v[i]);
    printf("%d\n", islands_at_rides(n, m, u, v, s, k));
    free(u); free(v);
    return 0;
}
