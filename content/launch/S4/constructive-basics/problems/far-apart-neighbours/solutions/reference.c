#include <stdio.h>

static char buf[1 << 21];

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    int len = 0;
    for (int c = 1; c <= t; c++) {
        int n;
        scanf("%d", &n);
        if (n == 2 || n == 3) {
            /* Roll number 2 has a neighbour, and every other roll number (1 or 3) is next to 2. */
            len += sprintf(buf + len, "-1\n");
            continue;
        }
        /* All even roll numbers in order, then all odd ones. */
        int printed = 0;
        for (int v = 2; v <= n; v += 2) {
            printed++;
            len += sprintf(buf + len, "%d%c", v, printed == n ? '\n' : ' ');
        }
        for (int v = 1; v <= n; v += 2) {
            printed++;
            len += sprintf(buf + len, "%d%c", v, printed == n ? '\n' : ' ');
        }
    }
    fwrite(buf, 1, len, stdout);
    return 0;
}
