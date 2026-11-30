#include <stdio.h>

/* All C(n, k) lines go into this buffer: at most 24310 lines of at most 40 characters. */
static char lines[24310 * 41 + 64];
static int len = 0;
static int cur[17];
static int n, k;

int pick_teams(int start, int size) {
    /* Base case: the team has k players, so cur[0 .. k - 1] is one finished team. */
    if (size == k) {
        for (int i = 0; i < k; i++) len += sprintf(lines + len, i > 0 ? " %d" : "%d", cur[i]);
        lines[len++] = '\n';
        return 1;
    }
    int need = k - size;
    int ways = 0;
    /* Try players after the last pick; p goes up to n - need + 1 so enough players are left (prune). */
    for (int p = start; p <= n - need + 1; p++) {
        cur[size] = p;
        ways += pick_teams(p + 1, size + 1);
    }
    return ways;
}

int main(void) {
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int count = pick_teams(1, 0);
    fwrite(lines, 1, len, stdout);
    printf("%d\n", count);
    return 0;
}
