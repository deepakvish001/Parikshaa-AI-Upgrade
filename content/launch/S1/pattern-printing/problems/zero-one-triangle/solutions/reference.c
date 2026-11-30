#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= i; j++) {
            int d = ((i + j) % 2 == 0) ? 1 : 0;
            if (j > 1) {
                printf(" ");
            }
            printf("%d", d);
        }
        printf("\n");
    }
    return 0;
}
