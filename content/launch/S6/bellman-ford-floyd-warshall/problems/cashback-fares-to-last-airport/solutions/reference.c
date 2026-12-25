#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Flight i goes u[i] -> v[i] with net fare w[i]. Returns 0 if n cannot be reached, else 1 and sets *fare. */
int cheapest_fare(int n, int m, const int* u, const int* v, const int* w, long long* fare) {
    const long long INF = 1LL << 60;
    long long* best = (long long*)malloc((n + 1) * sizeof(long long));
    for (int i = 0; i <= n; i++) best[i] = INF;
    best[1] = 0;
    for (int round = 1; round < n; round++) {
        int changed = 0;
        for (int i = 0; i < m; i++) {
            if (best[u[i]] < INF && best[u[i]] + w[i] < best[v[i]]) {
                best[v[i]] = best[u[i]] + w[i];
                changed = 1;
            }
        }
        if (!changed) break;
    }
    int found = best[n] < INF;
    *fare = best[n];
    free(best);
    return found;
}

int main(void) {
    static int u[2005], v[2005], w[2005];
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int i = 0; i < m; i++) scanf("%d %d %d", &u[i], &v[i], &w[i]);
    long long fare;
    if (cheapest_fare(n, m, u, v, w, &fare)) printf("%lld\n", fare);
    else printf("unreachable\n");
    return 0;
}
