#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int count = 0;
    for (int x = 2; x <= n; x++) {
        int total = 1;
        for (int d = 2; d * d <= x; d++) {
            if (x % d == 0) {
                total += d;
                if (d != x / d) {
                    total += x / d;
                }
            }
        }
        if (total == x) {
            if (count > 0) {
                printf(" ");
            }
            printf("%d", x);
            count++;
        }
    }
    if (count == 0) {
        printf("NONE");
    }
    printf("\n");
    return 0;
}
