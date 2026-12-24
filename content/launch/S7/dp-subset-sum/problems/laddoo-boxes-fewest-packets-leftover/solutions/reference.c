#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Return the fewest packets (at least one) whose total leaves r when divided by m, or -1. */
int fewest_packets(int n, int m, int r, const int* a) {
    static int best[1000], nxt[1000];
    int far = n + 1;
    for (int v = 0; v < m; v++) best[v] = far;
    for (int i = 0; i < n; i++) {
        int x = a[i] % m;
        for (int v = 0; v < m; v++) nxt[v] = best[v];
        nxt[x] = 1;
        for (int v = 0; v < m; v++) {
            int u = (v + x) % m;
            if (best[v] + 1 < nxt[u]) nxt[u] = best[v] + 1;
        }
        for (int v = 0; v < m; v++) best[v] = nxt[v];
    }
    return best[r] < far ? best[r] : -1;
}

int main(void) {
    int n, m, r;
    if (scanf("%d %d %d", &n, &m, &r) != 3) return 0;
    int a[1000];
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%d\n", fewest_packets(n, m, r, a));
    return 0;
}
