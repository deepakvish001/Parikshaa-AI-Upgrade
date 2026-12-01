#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 1; i <= n; i++) {
        for (int s = 0; s < n - i; s++) {
            printf(" ");
        }
        for (int d = 1; d <= i; d++) {
            printf("%d", d);
        }
        for (int d = i - 1; d >= 1; d--) {
            printf("%d", d);
        }
        printf("\n");
    }
    return 0;
}
