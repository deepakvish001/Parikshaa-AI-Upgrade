#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int fewest_from(int n, const int* head, const int* nxt, const int* to, int start, int goal) {
    int* rides = malloc((n + 1) * sizeof(int));
    int* order = malloc((n + 1) * sizeof(int));
    for (int i = 0; i <= n; i++) rides[i] = -1;
    rides[start] = 0;
    order[0] = start;
    int size = 1;
    for (int at = 0; at < size; at++) {
        int x = order[at];
        for (int k = head[x]; k >= 0; k = nxt[k])
            if (rides[to[k]] < 0) {
                rides[to[k]] = rides[x] + 1;
                order[size++] = to[k];
            }
    }
    int answer = rides[goal];
    free(rides); free(order);
    return answer;
}

/* ferry i goes from u[i] to v[i]. Returns the fewest rides there and back, or -1. */
int round_trip(int n, int m, const int* u, const int* v, int t) {
    int* head = malloc((n + 1) * sizeof(int));
    int* nxt = malloc((m + 1) * sizeof(int));
    int* to = malloc((m + 1) * sizeof(int));
    for (int i = 0; i <= n; i++) head[i] = -1;
    for (int i = 0; i < m; i++) {
        to[i] = v[i];
        nxt[i] = head[u[i]];
        head[u[i]] = i;
    }
    int go = fewest_from(n, head, nxt, to, 1, t);
    int back = fewest_from(n, head, nxt, to, t, 1);
    free(head); free(nxt); free(to);
    return go < 0 || back < 0 ? -1 : go + back;
}

int main(void) {
    int n, m, t;
    if (scanf("%d %d %d", &n, &m, &t) != 3) return 0;
    int* u = malloc((m + 1) * sizeof(int));
    int* v = malloc((m + 1) * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d", &u[i], &v[i]);
    printf("%d\n", round_trip(n, m, u, v, t));
    free(u); free(v);
    return 0;
}
