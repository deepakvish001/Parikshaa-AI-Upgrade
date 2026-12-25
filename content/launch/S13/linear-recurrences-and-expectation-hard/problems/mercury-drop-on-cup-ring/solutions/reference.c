#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 998244353LL
static long long power(long long b, long long e) {
    long long r = 1;
    for (b = (b % MOD + MOD) % MOD; e > 0; e >>= 1, b = b * b % MOD)
        if (e & 1) r = r * b % MOD;
    return r;
}

/* weights[4 * i .. 4 * i + 3] are p, q, u, v of cup i, for i = 1..n-1. Returns the expected time modulo MOD. */
long long expected_seconds(int n, int s, const int* weights) {
    /* time(i) = a x + b y + c z + e, with x, y, z the times of the cups 1, 2 and n-1 */
    long long inverse[101] = {0}, rows[3][4];
    for (int w = 1; w <= 100; w++) inverse[w] = power(w, MOD - 2);
    long long(*form)[4] = calloc(n + 3, sizeof(*form)); /* form[i + 1] belongs to cup i */
    form[0][2] = 1;
    form[2][0] = 1;
    form[3][1] = 1;
    for (int i = 1; i < n; i++) {
        const int* w = weights + 4 * i;
        long long total = w[0] + w[1] + w[2] + w[3];
        for (int j = 0; j < 4; j++) {
            long long sum = total * form[i + 1][j] - w[0] * form[i - 1][j] - w[1] * form[i][j] - w[2] * form[i + 2][j];
            if (j == 3) sum -= total;
            sum %= MOD;
            if (sum < 0) sum += MOD;
            form[i + 3][j] = sum * inverse[w[3]] % MOD;
        }
    }
    /* cup n-1 is z, cup n is cup 0, cup n+1 is cup 1 */
    memcpy(rows, form[n], sizeof(rows));
    rows[0][2] = (rows[0][2] + MOD - 1) % MOD;
    rows[2][0] = (rows[2][0] + MOD - 1) % MOD;
    for (int col = 0; col < 3; col++) {
        int at = col;
        while (at < 2 && rows[at][col] == 0) at++;
        for (int j = 0; j < 4; j++) {
            long long t = rows[at][j];
            rows[at][j] = rows[col][j];
            rows[col][j] = t;
        }
        long long w = power(rows[col][col], MOD - 2);
        for (int j = 0; j < 4; j++) rows[col][j] = rows[col][j] * w % MOD;
        for (int r = 0; r < 3; r++) {
            if (r == col) continue;
            long long f = MOD - rows[r][col];
            for (int j = 0; j < 4; j++) rows[r][j] = (rows[r][j] + f * rows[col][j]) % MOD;
        }
    }
    long long answer = form[s + 1][3];
    for (int j = 0; j < 3; j++) answer = (answer + form[s + 1][j] * (MOD - rows[j][3])) % MOD;
    free(form);
    return answer;
}

int main(void) {
    int n, s;
    if (scanf("%d %d", &n, &s) != 2) return 0;
    int* weights = (int*)calloc(4 * n, sizeof(int));
    for (int i = 4; i < 4 * n; i++) scanf("%d", &weights[i]);
    printf("%lld\n", expected_seconds(n, s, weights));
    free(weights);
    return 0;
}
