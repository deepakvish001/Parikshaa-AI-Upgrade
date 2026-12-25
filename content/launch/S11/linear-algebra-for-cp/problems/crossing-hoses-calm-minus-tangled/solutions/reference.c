#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 998244353LL

static long long power_mod(long long b, long long e) {
    long long r = 1;
    for (; e > 0; e >>= 1, b = b * b % MOD)
        if (e & 1) r = r * b % MOD;
    return r;
}

static long long a[205][205];

long long hose_balance(int n, char can[][205]) {
    for (int i = 0; i < n; i++)
        for (int j = 0; j < n; j++) a[i][j] = can[i][j] - '0';
    long long det = 1;
    int sign = 1;
    for (int col = 0; col < n; col++) {
        int pivot = col;
        while (pivot < n && a[pivot][col] == 0) pivot++;
        if (pivot == n) return 0;
        if (pivot != col) {
            for (int c = 0; c < n; c++) {
                long long t = a[pivot][c];
                a[pivot][c] = a[col][c];
                a[col][c] = t;
            }
            sign = -sign;
        }
        det = det * a[col][col] % MOD;
        long long inv = power_mod(a[col][col], MOD - 2);
        for (int r = col + 1; r < n; r++) {
            long long f = a[r][col] * inv % MOD;
            if (f == 0) continue;
            for (int c = col; c < n; c++) a[r][c] = (a[r][c] + (MOD - f) * a[col][c]) % MOD;
        }
    }
    return sign < 0 ? (MOD - det) % MOD : det;
}

int main(void) {
    static char can[205][205];
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%204s", can[i]);
    printf("%lld\n", hose_balance(n, can));
    return 0;
}
