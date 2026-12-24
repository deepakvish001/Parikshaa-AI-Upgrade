#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the closest doctor island (or -1) and writes its rides into *count. */
int nearest_doctor(int n, int m, const int* u, const int* v, int s, int k, const int* d, int* count) {
    int* head = malloc((n + 1) * sizeof(int));
    int* nxt = malloc((2 * m + 1) * sizeof(int));
    int* to = malloc((2 * m + 1) * sizeof(int));
    int* rides = malloc((n + 1) * sizeof(int));
    int* order = malloc((n + 1) * sizeof(int));
    int e = 0, size = 1, island = -1;
    for (int i = 0; i <= n; i++) head[i] = rides[i] = -1;
    for (int i = 0; i < m; i++) {
        to[e] = v[i]; nxt[e] = head[u[i]]; head[u[i]] = e++;
        to[e] = u[i]; nxt[e] = head[v[i]]; head[v[i]] = e++;
    }
    rides[s] = 0;
    order[0] = s;
    for (int at = 0; at < size; at++) {
        int x = order[at];
        for (int j = head[x]; j >= 0; j = nxt[j])
            if (rides[to[j]] < 0) {
                rides[to[j]] = rides[x] + 1;
                order[size++] = to[j];
            }
    }
    *count = -1;
    for (int i = 0; i < k; i++) {
        int c = d[i];
        if (rides[c] < 0) continue;
        if (island < 0 || rides[c] < *count || (rides[c] == *count && c < island)) {
            island = c;
            *count = rides[c];
        }
    }
    free(head); free(nxt); free(to); free(rides); free(order);
    return island;
}

int main(void) {
    int n, m, s, k;
    if (scanf("%d %d %d %d", &n, &m, &s, &k) != 4) return 0;
    int* d = malloc((k + 1) * sizeof(int));
    for (int i = 0; i < k; i++) scanf("%d", &d[i]);
    int* u = malloc((m + 1) * sizeof(int));
    int* v = malloc((m + 1) * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d", &u[i], &v[i]);
    int count;
    int island = nearest_doctor(n, m, u, v, s, k, d, &count);
    if (island < 0) printf("-1\n");
    else printf("%d %d\n", island, count);
    free(d); free(u); free(v);
    return 0;
}
