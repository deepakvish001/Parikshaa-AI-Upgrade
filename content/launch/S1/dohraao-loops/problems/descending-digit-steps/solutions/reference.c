#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 1; i <= n; i++) {
        for (int s = 1; s <= n - i; s++) {
            putchar(' ');
        }
        for (int d = i; d >= 1; d--) {
            printf("%d", d);
        }
        putchar('\n');
    }
    return 0;
}
