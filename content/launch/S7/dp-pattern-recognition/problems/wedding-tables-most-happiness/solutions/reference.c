#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int happiest_seating(int n, int (*like)[14], int s) {
    int size = 1 << n;
    static int score[1 << 14], best[1 << 14];
    for (int mask = 1; mask < size; mask++) {
        int low = __builtin_ctz(mask), rest = mask & (mask - 1);
        score[mask] = score[rest];
        for (int j = low + 1; j < n; j++)
            if (rest >> j & 1) score[mask] += like[low][j];
    }
    for (int mask = 1; mask < size; mask++) {
        int first = mask & -mask, others = mask ^ first;
        int top = -1000000000;
        for (int sub = others;; sub = (sub - 1) & others) {
            int table = sub | first;
            if (__builtin_popcount(table) <= s && score[table] + best[mask ^ table] > top)
                top = score[table] + best[mask ^ table];
            if (sub == 0) break;
        }
        best[mask] = top;
    }
    return best[size - 1];
}

int main(void) {
    int n, s;
    if (scanf("%d %d", &n, &s) != 2) return 0;
    static int like[14][14];
    for (int i = 0; i < n; i++)
        for (int j = 0; j < n; j++) scanf("%d", &like[i][j]);
    printf("%d\n", happiest_seating(n, like, s));
    return 0;
}
