#include <stdio.h>
#include <stdlib.h>
#include <string.h>

// Arrays are indexed 1..n. parent[i] and dist[i] matter for i >= 2.
// Put the total van distance in *cost and the boxes left outside depot 1 in *left.
void move_returns(int n, long long k, const int *parent, const int *dist, const long long *have,
                  const long long *room, long long *cost, long long *left) {
    static int head[40005], nxt[40005], order[40005];
    static long long got[40005];
    for (int i = 2; i <= n; i++) {
        nxt[i] = head[parent[i]];
        head[parent[i]] = i;
    }
    order[0] = 1;
    int size = 1;
    for (int at = 0; at < size; at++)
        for (int c = head[order[at]]; c != 0; c = nxt[c]) order[size++] = c;
    *cost = 0;
    *left = 0;
    for (int at = n - 1; at >= 0; at--) {
        int u = order[at];
        long long up = have[u] + got[u] - room[u];
        if (up < 0) up = 0;
        if (u == 1) {
            *left = up;
        } else {
            *cost += (up + k - 1) / k * dist[u];
            got[parent[u]] += up;
        }
    }
}

int main(void) {
    static int parent[40005], dist[40005];
    static long long have[40005], room[40005];
    int n;
    long long k, cost, left;
    if (scanf("%d %lld", &n, &k) != 2) return 0;
    for (int i = 2; i <= n; i++) if (scanf("%d", &parent[i]) != 1) return 0;
    for (int i = 2; i <= n; i++) if (scanf("%d", &dist[i]) != 1) return 0;
    for (int i = 1; i <= n; i++) if (scanf("%lld", &have[i]) != 1) return 0;
    for (int i = 1; i <= n; i++) if (scanf("%lld", &room[i]) != 1) return 0;
    move_returns(n, k, parent, dist, have, room, &cost, &left);
    printf("%lld %lld\n", cost, left);
    return 0;
}
