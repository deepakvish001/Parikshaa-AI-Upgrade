#include <stdio.h>

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    for (int k = 0; k < q; k++) {
        int m;
        scanf("%d", &m);
        int ones = 0;
        for (int t = m; t; t &= t - 1) ones++; /* clear the lowest set bit each time */
        printf("%d\n", 1 << ones);
        int s = m;
        while (1) {
            printf("%d", s);
            if (s == 0) break; /* 0 is the last submask */
            putchar(' ');
            s = (s - 1) & m;
        }
        putchar('\n');
    }
    return 0;
}
