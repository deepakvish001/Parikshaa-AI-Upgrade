#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 1; i <= n; i++) {
        for (int s = 0; s < n - i; s++) {
            printf(" ");
        }
        for (int s = 0; s < 2 * i - 1; s++) {
            printf("*");
        }
        printf("\n");
    }
    for (int i = n - 1; i >= 1; i--) {
        for (int s = 0; s < n - i; s++) {
            printf(" ");
        }
        for (int s = 0; s < 2 * i - 1; s++) {
            printf("*");
        }
        printf("\n");
    }
    return 0;
}
