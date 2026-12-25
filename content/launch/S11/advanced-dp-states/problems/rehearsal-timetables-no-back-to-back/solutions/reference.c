#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Return the number of timetables modulo 998244353. */
int count_timetables(int n, int m, const int* need, const int* size) {
    const long long MOD = 998244353;
    static long long choose[31][31], cur[31][31][4][4], nxt[31][31][4][4];
    for (int a = 0; a <= 30; a++) {
        choose[a][0] = 1;
        for (int b = 1; b <= a; b++) choose[a][b] = choose[a - 1][b - 1] + choose[a - 1][b];
    }
    int start[4] = {0}, left = 0, total = 0;
    for (int i = 0; i < n; i++) start[need[i]]++, left += need[i];
    for (int j = 0; j < m; j++) total += size[j];
    if (left != total) return 0;
    memset(cur, 0, sizeof cur);
    cur[start[2]][start[3]][0][0] = 1;
    for (int j = 0; j < m; j++) {
        int d = size[j];
        memset(nxt, 0, sizeof nxt);
        for (int c2 = 0; c2 <= n; c2++)
            for (int c3 = 0; c2 + c3 <= n; c3++)
                for (int p = 0; p <= 3; p++)
                    for (int q = 0; q <= 3; q++) {
                        long long value = cur[c2][c3][p][q];
                        if (!value) continue;
                        int c1 = left - 2 * c2 - 3 * c3;
                        for (int a3 = 0; a3 <= d && a3 <= c3; a3++)
                            for (int a2 = 0; a2 <= d - a3 && a2 <= c2 - q; a2++) {
                                int a1 = d - a3 - a2;
                                if (a1 > c1 - p) continue;
                                long long pick = choose[c3][a3] * choose[c2 - q][a2] % MOD * choose[c1 - p][a1] % MOD;
                                long long* to = &nxt[c2 - a2 + a3][c3 - a3][a2][a3];
                                *to = (*to + value * pick) % MOD;
                            }
                    }
        memcpy(cur, nxt, sizeof cur);
        left -= d;
    }
    return (int)cur[0][0][0][0];
}

int main(void) {
    int n, m, need[30], size[90];
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &need[i]);
    for (int j = 0; j < m; j++) scanf("%d", &size[j]);
    printf("%d\n", count_timetables(n, m, need, size));
    return 0;
}
