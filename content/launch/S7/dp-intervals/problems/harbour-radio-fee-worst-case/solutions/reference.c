#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int worst_fee(const int* f, int n) {
    static int cost[255][255];
    for (int i = n; i >= 1; i--) {
        for (int j = i; j <= n; j++) {
            int low = 2000000000;
            for (int k = i; k <= j; k++) {
                int left = cost[i][k - 1], right = cost[k + 1][j];
                int value = f[k - 1] + (left > right ? left : right);
                if (value < low) low = value;
            }
            cost[i][j] = low;
        }
    }
    return cost[1][n];
}

int main(void) {
    int n;
    int f[255];
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &f[i]);
    printf("%d\n", worst_fee(f, n));
    return 0;
}
