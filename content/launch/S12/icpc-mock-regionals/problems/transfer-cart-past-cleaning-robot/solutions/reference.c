#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int fastest_cart(int n, const int* bay, int m, const int* eu, const int* ev, int L, const int* patrol) {
    static int start[1005], fill[1005], near[6005], qu[101005], qt[101005];
    static char seen[101005];
    for (int i = 0; i < m; i++) {
        start[eu[i]]++;
        start[ev[i]]++;
    }
    for (int u = 1; u <= n; u++)
        if (bay[u - 1]) start[u]++;
    int total = 0;
    for (int u = 1; u <= n + 1; u++) {
        int d = start[u];
        start[u] = fill[u] = total;
        total += d;
    }
    for (int i = 0; i < m; i++) {
        near[fill[eu[i]]++] = ev[i];
        near[fill[ev[i]]++] = eu[i];
    }
    for (int u = 1; u <= n; u++)
        if (bay[u - 1]) near[fill[u]++] = u;
    if (patrol[0] == 1) return -1;
    if (n == 1) return 0;
    seen[L] = 1;
    qu[0] = 1;
    qt[0] = 0;
    int tail = 1;
    for (int head = 0; head < tail; head++) {
        int u = qu[head], t = qt[head];
        int now = patrol[t % L], then = patrol[(t + 1) % L];
        for (int i = start[u]; i < start[u + 1]; i++) {
            int v = near[i];
            if (v == then || (v != u && now == v && then == u)) continue;
            int state = v * L + (t + 1) % L;
            if (!seen[state]) {
                if (v == n) return t + 1;
                seen[state] = 1;
                qu[tail] = v;
                qt[tail] = t + 1;
                tail++;
            }
        }
    }
    return -1;
}

int main(void) {
    static int bay[1005], eu[2005], ev[2005], patrol[105];
    int n, m, L;
    if (scanf("%d %d %d", &n, &m, &L) != 3) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &bay[i]);
    for (int i = 0; i < m; i++) scanf("%d %d", &eu[i], &ev[i]);
    for (int i = 0; i < L; i++) scanf("%d", &patrol[i]);
    printf("%d\n", fastest_cart(n, bay, m, eu, ev, L, patrol));
    return 0;
}
