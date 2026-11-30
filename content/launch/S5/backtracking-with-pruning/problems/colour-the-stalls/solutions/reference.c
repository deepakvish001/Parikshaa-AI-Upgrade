#include <stdio.h>
#include <string.h>

/* At most 78732 colourings of at most 10 letters: 78732 * 11 bytes fit in this buffer. */
static char lines[78732 * 11 + 64];
static int len = 0;
static char colours[8], pattern[16], cur[16];
static int n, c;

int paint_from(int pos) {
    /* Base case: every stall has a colour, and every pair of neighbours was checked on the way. */
    if (pos == n) {
        memcpy(lines + len, cur, n);
        len += n;
        lines[len++] = '\n';
        return 1;
    }
    int ways = 0;
    /* A pre-coloured stall has one choice; a free stall '?' tries every colour in the given order. */
    for (int i = 0; i < c; i++) {
        char x = colours[i];
        if (pattern[pos] != '?' && pattern[pos] != x) continue;
        /* Check at once: the left neighbour is already painted. */
        if (pos > 0 && cur[pos - 1] == x) continue;
        cur[pos] = x;
        ways += paint_from(pos + 1);
        cur[pos] = '?'; /* backtrack */
    }
    return ways;
}

int main(void) {
    if (scanf("%d %d %7s %15s", &n, &c, colours, pattern) != 4) return 0;
    int count = paint_from(0);
    fwrite(lines, 1, len, stdout);
    printf("%d\n", count);
    return 0;
}
