#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 1; i <= n; i++) {
        int width = 2 * i - 1;
        for (int s = 0; s < n - i; s++) {
            printf(" ");
        }
        for (int k = 1; k <= width; k++) {
            if (k == 1 || k == width || i == n) {
                printf("*");
            } else {
                printf(" ");
            }
        }
        printf("\n");
    }
    return 0;
}
