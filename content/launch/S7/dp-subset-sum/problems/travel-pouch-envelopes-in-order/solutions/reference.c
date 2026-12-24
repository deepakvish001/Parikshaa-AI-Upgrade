#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Return the number of valid put/take plans that end with t, modulo 1000000007. */
long long pouch_ways(int n, int c, int t, const int* w) {
    static long long ways[1001], nxt[1001];
    ways[0] = 1;
    for (int i = 0; i < n; i++) {
        int x = w[i];
        for (int v = 0; v <= c; v++) {
            nxt[v] = v >= x ? ways[v - x] : 0;
            if (v + x <= c) nxt[v] = (nxt[v] + ways[v + x]) % 1000000007;
        }
        for (int v = 0; v <= c; v++) ways[v] = nxt[v];
    }
    return ways[t];
}

int main(void) {
    int n, c, t;
    if (scanf("%d %d %d", &n, &c, &t) != 3) return 0;
    int w[200];
    for (int i = 0; i < n; i++) scanf("%d", &w[i]);
    printf("%lld\n", pouch_ways(n, c, t, w));
    return 0;
}
