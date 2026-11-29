#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 1; i <= n; i++) {
        for (int k = n; k >= i; k--) {
            if (k < n) {
                putchar(' ');
            }
            printf("%d", k);
        }
        putchar('\n');
    }
    return 0;
}
