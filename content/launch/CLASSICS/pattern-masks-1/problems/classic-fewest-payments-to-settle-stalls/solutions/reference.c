#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* records[i] is {a, b, x}: shop a paid x for shop b. Return the fewest payments. */
int fewest_payments(int n, int m, int records[][3]) {
    long long balance[17] = {0};
    for (int i = 0; i < m; i++) {
        balance[records[i][0]] += records[i][2];
        balance[records[i][1]] -= records[i][2];
    }
    long long open_shops[16];
    int k = 0;
    for (int i = 1; i <= n; i++)
        if (balance[i] != 0) open_shops[k++] = balance[i];
    long long* total = (long long*)calloc(1 << k, sizeof(long long));
    int* groups = (int*)calloc(1 << k, sizeof(int));
    for (int mask = 1; mask < (1 << k); mask++) {
        total[mask] = total[mask & (mask - 1)] + open_shops[__builtin_ctz(mask)];
        int top = 0;
        for (int rest = mask; rest; rest &= rest - 1) {
            int got = groups[mask ^ (rest & -rest)];
            if (got > top) top = got;
        }
        groups[mask] = top + (total[mask] == 0);
    }
    int answer = k - groups[(1 << k) - 1];
    free(total);
    free(groups);
    return answer;
}

int main(void) {
    static int records[2000][3];
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int i = 0; i < m; i++) scanf("%d %d %d", &records[i][0], &records[i][1], &records[i][2]);
    printf("%d\n", fewest_payments(n, m, records));
    return 0;
}
