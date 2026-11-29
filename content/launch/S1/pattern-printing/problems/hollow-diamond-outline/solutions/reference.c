#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int r = 1; r <= 2 * n - 1; r++) {
        int i;
        if (r <= n) {
            i = r;
        } else {
            i = 2 * n - r;
        }
        for (int j = 0; j < n - i; j++) putchar(' ');
        putchar('*');
        if (i > 1) {
            for (int j = 0; j < 2 * i - 3; j++) putchar(' ');
            putchar('*');
        }
        putchar('\n');
    }
    return 0;
}
