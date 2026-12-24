#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_number(const void* a, const void* b) {
    int x = *(const int*)a, y = *(const int*)b;
    return (x > y) - (x < y);
}

static int enough(int n, const int* head, const int* nxt, const int* to, const int* cost, int level, int k) {
    int* rides = malloc((n + 1) * sizeof(int));
    int* order = malloc((n + 1) * sizeof(int));
    for (int i = 0; i <= n; i++) rides[i] = -1;
    rides[1] = 0;
    order[0] = 1;
    int size = 1;
    for (int at = 0; at < size; at++) {
        int x = order[at];
        for (int j = head[x]; j >= 0; j = nxt[j])
            if (cost[j] <= level && rides[to[j]] < 0) {
                rides[to[j]] = rides[x] + 1;
                order[size++] = to[j];
            }
    }
    int ok = rides[n] >= 0 && rides[n] <= k;
    free(rides); free(order);
    return ok;
}

/* Returns the smallest pass level that reaches n within k rides, or -1. */
int cheapest_pass(int n, int m, const int* u, const int* v, const int* w, int k) {
    if (n == 1) return 0;
    if (m == 0) return -1;
    int* head = malloc((n + 1) * sizeof(int));
    int* nxt = malloc(2 * m * sizeof(int));
    int* to = malloc(2 * m * sizeof(int));
    int* cost = malloc(2 * m * sizeof(int));
    int* levels = malloc(m * sizeof(int));
    int e = 0, answer = -1;
    for (int i = 0; i <= n; i++) head[i] = -1;
    for (int i = 0; i < m; i++) {
        to[e] = v[i]; cost[e] = w[i]; nxt[e] = head[u[i]]; head[u[i]] = e++;
        to[e] = u[i]; cost[e] = w[i]; nxt[e] = head[v[i]]; head[v[i]] = e++;
        levels[i] = w[i];
    }
    qsort(levels, m, sizeof(int), by_number);
    if (enough(n, head, nxt, to, cost, levels[m - 1], k)) {
        int low = 0, high = m - 1;
        while (low < high) {
            int mid = (low + high) / 2;
            if (enough(n, head, nxt, to, cost, levels[mid], k)) high = mid;
            else low = mid + 1;
        }
        answer = levels[low];
    }
    free(head); free(nxt); free(to); free(cost); free(levels);
    return answer;
}

int main(void) {
    int n, m, k;
    if (scanf("%d %d %d", &n, &m, &k) != 3) return 0;
    int* u = malloc((m + 1) * sizeof(int));
    int* v = malloc((m + 1) * sizeof(int));
    int* w = malloc((m + 1) * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d %d", &u[i], &v[i], &w[i]);
    printf("%d\n", cheapest_pass(n, m, u, v, w, k));
    free(u); free(v); free(w);
    return 0;
}
