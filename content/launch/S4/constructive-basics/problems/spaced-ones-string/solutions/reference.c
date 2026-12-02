#include <stdio.h>

static char buf[1 << 20];

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    int len = 0;
    for (int c = 1; c <= t; c++) {
        int n, k;
        scanf("%d %d", &n, &k);
        /* k scooters with a gap between each 2 need at least 2k - 1 slots. */
        if (k > (n + 1) / 2) {
            len += sprintf(buf + len, "-1\n");
            continue;
        }
        /* Fill from the left: scooters in slots 1, 3, 5, ... (0-based 0, 2, 4, ...). */
        for (int i = 0; i < n; i++) buf[len + i] = '0';
        for (int j = 0; j < k; j++) buf[len + 2 * j] = '1';
        len += n;
        buf[len++] = '\n';
    }
    fwrite(buf, 1, len, stdout);
    return 0;
}
