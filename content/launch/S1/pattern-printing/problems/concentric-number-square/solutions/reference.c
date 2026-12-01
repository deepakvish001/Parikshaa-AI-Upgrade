#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= n; j++) {
            int k = i;
            if (j < k) k = j;
            if (n + 1 - i < k) k = n + 1 - i;
            if (n + 1 - j < k) k = n + 1 - j;
            if (j > 1) putchar(' ');
            printf("%d", k);
        }
        putchar('\n');
    }
    return 0;
}
