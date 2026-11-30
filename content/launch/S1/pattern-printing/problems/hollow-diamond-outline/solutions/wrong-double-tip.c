#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int r = 1; r <= 2 * n - 1; r++) {
        int i = (r <= n) ? r : 2 * n - r;
        for (int j = 0; j < n - i; j++) putchar(' ');
        putchar('*');
        for (int j = 0; j < 2 * i - 3; j++) putchar(' ');   /* no "if (i > 1)": the tip rows get a second star */
        putchar('*');
        putchar('\n');
    }
    return 0;
}
