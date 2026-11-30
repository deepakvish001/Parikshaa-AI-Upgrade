#include <stdio.h>
#include <stdlib.h>

/* All lines go into this buffer: at most 6000 lines of at most 120 characters. */
static char lines[6000 * 121 + 64];
static int len = 0;
static int coins[10], cur[60];
static int m, k, curSize = 0;

int cmp(const void *x, const void *y) { return *(const int *)x - *(const int *)y; }

int find_combos(int start, int left) {
    /* Base case: nothing is left to pay, so cur[0 .. curSize - 1] is one finished combination. */
    if (left == 0) {
        for (int i = 0; i < curSize; i++) len += sprintf(lines + len, i > 0 ? " %d" : "%d", cur[i]);
        lines[len++] = '\n';
        return 1;
    }
    int ways = 0;
    for (int i = start; i < m; i++) {
        /* coins is sorted, so every coin from here on is too big as well. */
        if (coins[i] > left) break;
        cur[curSize++] = coins[i];
        /* The next call starts at i, not i + 1: the same coin may be used again. */
        ways += find_combos(i, left - coins[i]);
        curSize--;
    }
    return ways;
}

int main(void) {
    if (scanf("%d %d", &m, &k) != 2) return 0;
    for (int i = 0; i < m; i++) scanf("%d", &coins[i]);
    qsort(coins, m, sizeof(int), cmp);
    int count = find_combos(0, k);
    fwrite(lines, 1, len, stdout);
    printf("%d\n", count);
    return 0;
}
