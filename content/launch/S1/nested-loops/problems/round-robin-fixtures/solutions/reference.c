#include <stdio.h>

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int total = 0;
    for (int i = 1; i <= n; i++) {
        for (int j = i + 1; j <= n; j++) {
            printf("%d vs %d\n", i, j);
            total++;
        }
    }
    printf("%d\n", total);
    int left = 0;
    for (int i = 1; i <= n; i++) {
        for (int j = i + 1; j <= n; j++) {
            if (i == k || j == k) {
                continue;
            }
            printf("%d vs %d\n", i, j);
            left++;
        }
    }
    printf("%d\n", left);
    return 0;
}
