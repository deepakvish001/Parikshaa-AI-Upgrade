#include <stdio.h>

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int r, c;
        scanf("%d %d", &r, &c);
        if (r == 1 && c == 1) {
            printf("0\n");
            continue;
        }
        /* 1 column: rows 2..r+1, column 1. Otherwise row i gets i, column j gets r + j. */
        for (int i = 1; i <= r; i++)
            for (int j = 1; j <= c; j++) {
                long long val = (c == 1) ? i + 1 : (long long)i * (r + j);
                printf("%lld%c", val, j < c ? ' ' : '\n');
            }
    }
    return 0;
}
