#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long most_cash(int n, int c, int m, const int* ru, const int* rv, const int* rw) {
    const long long top = 1000000000000000000LL;
    long long best[301];
    for (int i = 0; i <= n; i++) best[i] = -1;
    best[1] = c;
    for (int turn = 0; turn < 3 * n; turn++) {
        int changed = 0;
        for (int i = 0; i < m; i++) {
            int u = ru[i], v = rv[i];
            if (best[u] < 0) continue;
            long long cash = best[u] == top ? top : best[u] + rw[i];
            if (cash < 0) continue;
            if (cash > best[v]) {
                best[v] = turn >= n ? top : cash;
                changed = 1;
            }
        }
        if (!changed) break;
    }
    return best[n] == top ? -2 : best[n];
}

int main(void) {
    static int ru[1500], rv[1500], rw[1500];
    int n, m, c;
    if (scanf("%d %d %d", &n, &m, &c) != 3) return 0;
    for (int i = 0; i < m; i++) scanf("%d %d %d", &ru[i], &rv[i], &rw[i]);
    printf("%lld\n", most_cash(n, c, m, ru, rv, rw));
    return 0;
}
