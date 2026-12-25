#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 1000000007LL

int pairs_of_lists(long long n, long long k) {
    /* the sums over all rows: f*f, f*last[c], last[c]*last[c], last[c]*last[e] with c != e */
    long long move[4][4] = {
        {4 * k, -4, 1, 0},
        {2 * k, 2 * k - 3, 0, -1},
        {k, 0, k - 1, 0},
        {0, 2 * (k - 1), 0, k - 2},
    };
    for (int r = 0; r < 4; r++)
        for (int c = 0; c < 4; c++) move[r][c] = (move[r][c] % MOD + MOD) % MOD;
    long long sums[4] = {1, 0, 0, 0};
    while (n > 0) {
        if (n & 1) {
            long long fresh[4] = {0, 0, 0, 0};
            for (int r = 0; r < 4; r++)
                for (int c = 0; c < 4; c++) fresh[r] = (fresh[r] + move[r][c] * sums[c]) % MOD;
            memcpy(sums, fresh, sizeof(sums));
        }
        long long twice[4][4] = {{0}};
        for (int r = 0; r < 4; r++)
            for (int c = 0; c < 4; c++)
                for (int i = 0; i < 4; i++) twice[r][c] = (twice[r][c] + move[r][i] * move[i][c]) % MOD;
        memcpy(move, twice, sizeof(move));
        n >>= 1;
    }
    return (int)sums[0];
}

int main(void) {
    long long n, k;
    if (scanf("%lld %lld", &n, &k) != 2) return 0;
    printf("%d\n", pairs_of_lists(n, k));
    return 0;
}
