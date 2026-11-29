#include <stdio.h>

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= m; j++) {
            if (j > 1) {
                printf(" ");
            }
            printf("%d", i * j);
        }
        printf("\n");
    }
    return 0;
}
