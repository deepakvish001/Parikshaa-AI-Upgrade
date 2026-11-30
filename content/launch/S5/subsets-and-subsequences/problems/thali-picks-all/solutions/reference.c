#include <stdio.h>

/* All 2^n lines go into this buffer: at most 4096 lines of at most 63 characters. */
static char lines[4096 * 64 + 64];
static int len = 0;
static int prices[12], cur[12];
static int n, budget, curSize = 0;

int list_thalis(int i, int total) {
    /* Base case: every dish is decided, so cur[0 .. curSize - 1] is one finished thali. */
    if (i == n) {
        len += sprintf(lines + len, "%d", curSize);
        for (int k = 0; k < curSize; k++) len += sprintf(lines + len, " %d", cur[k]);
        lines[len++] = '\n';
        return total <= budget ? 1 : 0;
    }
    /* 1. Skip dish i first. */
    int skip = list_thalis(i + 1, total);
    /* 2. Then take dish i: push it on the shared array, and pop it after the call (backtrack). */
    cur[curSize++] = prices[i];
    int take = list_thalis(i + 1, total + prices[i]);
    curSize--;
    return skip + take;
}

int main(void) {
    if (scanf("%d %d", &n, &budget) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &prices[i]);
    int count = list_thalis(0, 0);
    fwrite(lines, 1, len, stdout);
    printf("%d\n", count);
    return 0;
}
