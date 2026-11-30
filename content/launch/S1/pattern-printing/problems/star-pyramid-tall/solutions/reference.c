#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 1; i <= n; i++) {
        int spaces = n - i;
        int stars = 2 * i - 1;
        for (int s = 1; s <= spaces; s++) {
            putchar(' ');
        }
        for (int t = 1; t <= stars; t++) {
            putchar('*');
        }
        putchar('\n');
    }
    return 0;
}
