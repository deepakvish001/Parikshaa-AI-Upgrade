#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 1000000007LL

static long long step_[60][60], sq_[60][60];
/* Trail i joins a[i] and b[i], posts are 1-based. Returns the number of routes modulo 1000000007. */
long long count_routes(int n, int m, const int* a, const int* b, int s, int t, long long steps) {
    static long long adj[30][30];
    long long deg[30] = {0}, vec[60] = {0}, nv[60];
    memset(adj, 0, sizeof adj);
    for (int i = 0; i < m; i++) {
        adj[a[i] - 1][b[i] - 1] = adj[b[i] - 1][a[i] - 1] = 1;
        deg[a[i] - 1]++;
        deg[b[i] - 1]++;
    }
    s--;
    t--;
    if (steps == 0) return s == t;
    if (steps == 1) return adj[s][t];
    int size = 2 * n;
    for (int i = 0; i < n; i++) vec[n + i] = adj[i][t];
    for (int i = 0; i < n; i++)
        for (int j = 0; j < n; j++) vec[i] += adj[i][j] * adj[j][t];
    vec[t] -= deg[t];
    for (int i = 0; i < size; i++) vec[i] = (vec[i] % MOD + MOD) % MOD;
    memset(step_, 0, sizeof step_);
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) step_[i][j] = adj[i][j];
        step_[i][n + i] = (MOD + 1 - deg[i]) % MOD;
        step_[n + i][i] = 1;
    }
    long long power = steps - 2;
    while (power > 0) {
        if (power & 1) {
            for (int i = 0; i < size; i++) {
                nv[i] = 0;
                for (int j = 0; j < size; j++) nv[i] = (nv[i] + step_[i][j] * vec[j]) % MOD;
            }
            memcpy(vec, nv, sizeof nv);
        }
        power >>= 1;
        if (power > 0) {
            memset(sq_, 0, sizeof sq_);
            for (int i = 0; i < size; i++)
                for (int k = 0; k < size; k++) {
                    if (!step_[i][k]) continue;
                    for (int j = 0; j < size; j++) sq_[i][j] = (sq_[i][j] + step_[i][k] * step_[k][j]) % MOD;
                }
            memcpy(step_, sq_, sizeof step_);
        }
    }
    return vec[s];
}

int main(void) {
    int n, m, s, t;
    long long steps;
    if (scanf("%d %d %d %d %lld", &n, &m, &s, &t, &steps) != 5) return 0;
    static int a[500], b[500];
    for (int i = 0; i < m; i++) scanf("%d %d", &a[i], &b[i]);
    printf("%lld\n", count_routes(n, m, a, b, s, t, steps));
    return 0;
}
