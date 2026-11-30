#include <stdio.h>

/* d counts flips: d[l] += 1, d[r + 1] -= 1. n + 2 boxes, because r + 1 can be n + 1. */
static int d[1000002];

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int j = 0; j < m; j++) {
        int l, r;
        scanf("%d %d", &l, &r);
        d[l] += 1;
        d[r + 1] -= 1;
    }
    /* run = how many switches cover bulb i. An odd count leaves the bulb on. */
    int on = 0, run = 0;
    for (int i = 1; i <= n; i++) {
        run += d[i];
        on += run % 2;
    }
    printf("%d\n", on);
    return 0;
}
