#include <stdio.h>
#include <string.h>

/* All n! lines go into this buffer: at most 40320 lines of at most 35 characters. */
static char lines[40320 * 36 + 64];
static int len = 0;
static char names[8][8];
static int used[8], cur[8];
static int n;

int seat_all(int depth) {
    /* Base case: every chair has a guest, so cur[0 .. n - 1] is one finished order. */
    if (depth == n) {
        for (int k = 0; k < n; k++) {
            if (k > 0) lines[len++] = ' ';
            int l = strlen(names[cur[k]]);
            memcpy(lines + len, names[cur[k]], l);
            len += l;
        }
        lines[len++] = '\n';
        return 1;
    }
    int ways = 0;
    /* Try the free guests on the next chair in input order, and free each one after its call (backtrack). */
    for (int g = 0; g < n; g++) {
        if (used[g]) continue;
        used[g] = 1;
        cur[depth] = g;
        ways += seat_all(depth + 1);
        used[g] = 0;
    }
    return ways;
}

int main(void) {
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%7s", names[i]);
    int count = seat_all(0);
    fwrite(lines, 1, len, stdout);
    printf("%d\n", count);
    return 0;
}
