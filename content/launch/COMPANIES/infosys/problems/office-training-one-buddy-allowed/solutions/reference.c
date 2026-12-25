#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long bigger(long long a, long long b) {
    return a > b ? a : b;
}
long long out[50005], alone[50005], gain[50005], pairv[50005];

long long best_batch(int n, const int* parent, const long long* w) {
    for (int i = 1; i <= n; i++) {
        alone[i] = w[i];
        gain[i] = (-4000000000000000000LL);
    }
    for (int v = n; v >= 1; v--) {
        if (gain[v] != (-4000000000000000000LL)) pairv[v] = alone[v] + gain[v];
        long long best = bigger(out[v], bigger(alone[v], pairv[v]));  // viz: done
        if (v > 1) {
            int p = parent[v];
            out[p] += best;
            alone[p] += out[v];                                       // viz: up
            gain[p] = bigger(gain[p], alone[v] - out[v]);
        }
    }
    return bigger(out[1], bigger(alone[1], pairv[1]));
}

long long w[50005];
int parent[50005];

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 1; i <= n; i++) scanf("%lld", &w[i]);
    for (int i = 2; i <= n; i++) scanf("%d", &parent[i]);
    printf("%lld\n", best_batch(n, parent, w));
    return 0;
}
