#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static char memo[1 << 20]; /* 0 unknown, 1 win, 2 lose */
static int win(int m, int used, int need) {
    if (memo[used]) return memo[used] == 1;
    int res = 0;
    for (int x = 1; x <= m && !res; x++) {
        int bit = 1 << (x - 1);
        if (used & bit) continue;
        if (x >= need || !win(m, used | bit, need - x)) res = 1;
    }
    memo[used] = res ? 1 : 2;
    return res;
}
/* Return 1 if the first player can force a win, else 0. */
int can_win(int m, int target) {
    if (m * (m + 1) / 2 < target) return 0;
    return win(m, 0, target);
}

int main(void) {
    int m, target;
    if (scanf("%d %d", &m, &target) != 2) return 0;
    printf("%s\n", can_win(m, target) ? "YES" : "NO");
    return 0;
}
