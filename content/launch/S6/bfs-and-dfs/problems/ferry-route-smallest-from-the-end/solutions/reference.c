#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Writes the chosen route from 1 to n into route and returns its number of islands (0 if none). */
int book_route(int n, int m, const int* u, const int* v, int* route) {
    int* head = malloc((n + 1) * sizeof(int));
    int* nxt = malloc((2 * m + 1) * sizeof(int));
    int* to = malloc((2 * m + 1) * sizeof(int));
    int* rides = malloc((n + 1) * sizeof(int));
    int* order = malloc((n + 1) * sizeof(int));
    int e = 0, size = 1, length = 0;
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
    if (rides[n] >= 0) {
        length = rides[n] + 1;
        route[rides[n]] = n;
        for (int at = rides[n]; at > 0; at--) {
            int x = route[at], back = n + 1;
            for (int k = head[x]; k >= 0; k = nxt[k])
                if (rides[to[k]] == rides[x] - 1 && to[k] < back) back = to[k];
            route[at - 1] = back;
        }
    }
    free(head); free(nxt); free(to); free(rides); free(order);
    return length;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* u = malloc((m + 1) * sizeof(int));
    int* v = malloc((m + 1) * sizeof(int));
    int* route = malloc((n + 1) * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d", &u[i], &v[i]);
    int length = book_route(n, m, u, v, route);
    if (length == 0) {
        printf("-1\n");
    } else {
        printf("%d\n", length - 1);
        for (int i = 0; i < length; i++) printf("%d%c", route[i], i + 1 < length ? ' ' : '\n');
    }
    free(u); free(v); free(route);
    return 0;
}
