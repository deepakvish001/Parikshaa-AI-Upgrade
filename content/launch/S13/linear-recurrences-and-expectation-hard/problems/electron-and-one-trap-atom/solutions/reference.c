#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 998244353LL
static int w[20005][6]; /* w[i] are the 2b weights of atom i, for i = 1..n */
static long long rows[20005][7], up[20005][4], low[20005][4];
static long long hops[20005], pivot[20005], line[20005], chance[20005];

static long long power(long long b, long long e) {
    long long r = 1;
    for (; e > 0; e >>= 1, b = b * b % MOD)
        if (e & 1) r = r * b % MOD;
    return r;
}

/* Writes answer[i] for the trap at atom i = 1..n. */
void hops_with_trap(int n, int b, int s, long long* answer) {
    for (int i = 1; i <= n; i++) {
        for (int d = 1; d <= b; d++) { /* rows[i][b + d] is column i + d */
            if (i - d >= 1) rows[i][b - d] = (MOD - w[i][b - d]) % MOD;
            if (i + d <= n) rows[i][b + d] = (MOD - w[i][b + d - 1]) % MOD;
        }
        for (int j = 0; j < 2 * b; j++) hops[i] += w[i][j];
        rows[i][b] = hops[i];
    }
    /* up[i][u]: entry (i, i+u) divided by the pivot; low[i][u]: the factor of row i+u */
    for (int i = 1; i <= n; i++) {
        long long inv = pivot[i] = power(rows[i][b], MOD - 2);
        for (int u = 1; u <= b; u++) up[i][u] = rows[i][b + u] * inv % MOD;
        for (int t = 1; t <= b && i + t <= n; t++) {
            long long* below = rows[i + t];
            long long f = below[b - t] * inv % MOD;
            low[i][t] = f;
            for (int u = 1; u <= b; u++) below[b - t + u] = (below[b - t + u] + (MOD - f) * rows[i][b + u]) % MOD;
            hops[i + t] = (hops[i + t] + (MOD - f) * hops[i]) % MOD;
        }
    }
    /* row s of the inverse, first half */
    line[s] = 1;
    for (int i = s; i <= n; i++) {
        for (int u = 1; u <= b; u++) line[i + u] = (line[i + u] + (MOD - line[i]) * up[i][u]) % MOD;
        line[i] = line[i] * pivot[i] % MOD;
    }
    long long near[4][4] = {{0}}; /* inverse at rows and columns i..i+b */
    for (int i = n; i >= 1; i--) {
        hops[i] = hops[i] * pivot[i] % MOD;
        for (int u = 1; u <= b; u++) {
            hops[i] = (hops[i] + (MOD - up[i][u]) * hops[i + u]) % MOD;
            line[i] = (line[i] + (MOD - low[i][u]) * line[i + u]) % MOD;
        }
        for (int r = b; r >= 1; r--)
            for (int c = b; c >= 1; c--) near[r][c] = near[r - 1][c - 1];
        for (int v = 1; v <= b; v++) {
            near[0][v] = near[v][0] = 0;
            for (int u = 1; u <= b; u++) {
                near[0][v] = (near[0][v] + (MOD - up[i][u]) * near[u][v]) % MOD;
                near[v][0] = (near[v][0] + (MOD - low[i][u]) * near[v][u]) % MOD;
            }
        }
        near[0][0] = pivot[i];
        for (int u = 1; u <= b; u++) near[0][0] = (near[0][0] + (MOD - up[i][u]) * near[u][0]) % MOD;
        chance[i] = line[i] * power(near[0][0], MOD - 2) % MOD;
    }
    for (int i = 1; i <= n; i++) answer[i] = (hops[s] + (MOD - chance[i]) * hops[i]) % MOD;
}

int main(void) {
    static long long answer[20005];
    int n, b, s;
    if (scanf("%d %d %d", &n, &b, &s) != 3) return 0;
    for (int i = 1; i <= n; i++)
        for (int j = 0; j < 2 * b; j++) scanf("%d", &w[i][j]);
    hops_with_trap(n, b, s, answer);
    for (int i = 1; i <= n; i++) printf("%lld ", answer[i]);
    printf("\n");
    return 0;
}
