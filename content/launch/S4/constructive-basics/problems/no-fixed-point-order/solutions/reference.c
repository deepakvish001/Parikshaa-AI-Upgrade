#include <stdio.h>

static char buf[1 << 21];

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    int len = 0;
    for (int c = 1; c <= t; c++) {
        int n;
        scanf("%d", &n);
        if (n == 1) {
            /* The only copy is the student's own copy, so no plan exists. */
            len += sprintf(buf + len, "-1\n");
            continue;
        }
        /* Shift by one: student i checks copy i + 1, and student n checks copy 1. */
        for (int i = 1; i <= n; i++) {
            len += sprintf(buf + len, "%d%c", i % n + 1, i == n ? '\n' : ' ');
        }
    }
    fwrite(buf, 1, len, stdout);
    return 0;
}
