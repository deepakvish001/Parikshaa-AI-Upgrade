#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long most_earned(int k, int n, const int* x, const int* y) {
    const long long LOW = -(1LL << 60);
    long long one[51], two[51];
    for (int u = 0; u <= k; u++) one[u] = two[u] = LOW;
    one[0] = x[0];
    two[0] = y[0];
    for (int i = 1; i < n; i++) {
        for (int u = k; u > 0; u--) {
            long long p = one[u], q = two[u];
            one[u] = p + x[i] > two[u - 1] ? p + x[i] : two[u - 1];
            two[u] = q + y[i] > one[u - 1] ? q + y[i] : one[u - 1];
        }
        one[0] += x[i];
        two[0] += y[i];
    }
    long long best = 0;
    for (int u = 0; u <= k; u++) {
        if (one[u] > best) best = one[u];
        if (two[u] > best) best = two[u];
    }
    return best;
}

int main(void) {
    static int x[10000], y[10000];
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &x[i]);
    for (int i = 0; i < n; i++) scanf("%d", &y[i]);
    printf("%lld\n", most_earned(k, n, x, y));
    return 0;
}
