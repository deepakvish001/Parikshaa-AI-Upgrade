#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* The arrays use the indexes 1..n; boss[i] < i. Return the largest number of used beads. */
long long most_beads(int n, const int* boss, const long long* make, const long long* need, const long long* lane) {
    const long long FAR = 1LL << 62;
    long long** rest = (long long**)malloc((n + 1) * sizeof(long long*));
    int* len = (int*)malloc((n + 1) * sizeof(int));
    for (int v = 0; v <= n; v++) {
        rest[v] = (long long*)calloc(1, sizeof(long long));
        len[v] = 1;
    }
    for (int v = n; v >= 1; v--) {
        long long* g = rest[v];
        int s = len[v];
        long long* f = (long long*)malloc((s + 1) * sizeof(long long));
        for (int k = 0; k < s; k++) f[k] = g[k] + need[v] + lane[v] * k;
        f[s] = FAR;
        for (int k = 0; k < s; k++)
            if (g[k] + make[v] < f[k + 1]) f[k + 1] = g[k] + make[v];
        free(g);
        rest[v] = f;
        len[v] = s + 1;
        if (v > 1) {
            int b = boss[v];
            long long* up = rest[b];
            int total = len[b] + s;
            long long* out = (long long*)malloc(total * sizeof(long long));
            for (int i = 0; i < total; i++) out[i] = FAR;
            for (int i = 0; i < len[b]; i++)
                for (int j = 0; j <= s; j++)
                    if (up[i] + f[j] < out[i + j]) out[i + j] = up[i] + f[j];
            free(up);
            free(f);
            rest[v] = NULL;
            rest[b] = out;
            len[b] = total;
        }
    }
    long long best = rest[1][0];
    for (int k = 1; k < len[1]; k++)
        if (rest[1][k] < best) best = rest[1][k];
    return best;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* boss = (int*)calloc(n + 1, sizeof(int));
    for (int i = 2; i <= n; i++) scanf("%d", &boss[i]);
    long long* v[3];
    for (int t = 0; t < 3; t++) {
        v[t] = (long long*)calloc(n + 1, sizeof(long long));
        for (int i = 1; i <= n; i++) scanf("%lld", &v[t][i]);
    }
    printf("%lld\n", most_beads(n, boss, v[0], v[1], v[2]));
    return 0;
}
