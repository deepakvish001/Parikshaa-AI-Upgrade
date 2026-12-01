#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int r = 1; r <= 2 * n; r++) {
        int i;
        if (r <= n) {
            i = r;
        } else {
            i = 2 * n + 1 - r;
        }
        int gap = 2 * (n - i);
        for (int j = 0; j < i; j++) putchar('*');
        for (int j = 0; j < gap; j++) putchar(' ');
        for (int j = 0; j < i; j++) putchar('*');
        putchar('\n');
    }
    return 0;
}
