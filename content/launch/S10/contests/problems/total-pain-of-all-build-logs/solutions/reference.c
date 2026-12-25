#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 1000000007LL

static void matmul(long long x[27][27], long long y[27][27], int rows, int size) {
    static long long z[27][27];
    for (int i = 0; i < rows; i++)
        for (int j = 0; j < size; j++) {
            long long total = 0;
            for (int m = 0; m < size; m++) total = (total + x[i][m] * y[m][j]) % MOD;
            z[i][j] = total;
        }
    memcpy(x, z, sizeof(long long) * 27 * rows);
}

int release_pain(long long n, int k) {
    static long long step[27][27], vec[27][27];
    int size = 3 * (k + 1);
    vec[0][0] = 1;
    for (int s = 0; s <= k; s++) {
        for (int j = 0; j < 3; j++) step[3 * s + j][j] = 1;
        if (s < k) {
            int t = 3 * (s + 1);
            step[3 * s][t] = step[3 * s][t + 1] = step[3 * s][t + 2] = 1;
            step[3 * s + 1][t + 1] = 1;
            step[3 * s + 1][t + 2] = 2;
            step[3 * s + 2][t + 2] = 1;
        }
    }
    while (n > 0) {
        if (n & 1) matmul(vec, step, 1, size);
        matmul(step, step, size, size);
        n >>= 1;
    }
    long long total = 0;
    for (int s = 0; s <= k; s++) total = (total + vec[0][3 * s + 2]) % MOD;
    return (int)total;
}

int main(void) {
    long long n;
    int k;
    if (scanf("%lld %d", &n, &k) != 2) return 0;
    printf("%d\n", release_pain(n, k));
    return 0;
}
