#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long least_loss(int n, int S, int apps[][4]) {
    const long long none = 1000000000000000000LL;
    static long long best[10001];
    best[0] = 0;
    for (int f = 1; f <= S; f++) best[f] = none;
    for (int i = 0; i < n; i++)
        for (int freed = S; freed >= 0; freed--) {
            long long now = best[freed];
            if (now == none) continue;
            for (int k = 0; k < 4; k += 2) {
                int to = freed + apps[i][k] < S ? freed + apps[i][k] : S;
                if (now + apps[i][k + 1] < best[to]) best[to] = now + apps[i][k + 1];
            }
        }
    return best[S] < none ? best[S] : -1;
}

int main(void) {
    static int apps[100][4];
    int n, S;
    if (scanf("%d %d", &n, &S) != 2) return 0;
    for (int i = 0; i < n; i++)
        for (int k = 0; k < 4; k++) scanf("%d", &apps[i][k]);
    printf("%lld\n", least_loss(n, S, apps));
    return 0;
}
