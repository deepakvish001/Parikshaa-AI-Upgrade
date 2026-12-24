#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* price[i][j] is stall j of step i, both from 0. */
int cheapest_descent(int n, int price[][400]) {
    int best[400];
    for (int j = 0; j < n; j++) best[j] = price[n - 1][j];
    for (int i = n - 2; i >= 0; i--) {
        for (int j = 0; j <= i; j++) {
            int below = best[j] < best[j + 1] ? best[j] : best[j + 1];
            best[j] = price[i][j] + below;
        }
    }
    return best[0];
}

int main(void) {
    static int price[400][400];
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++)
        for (int j = 0; j <= i; j++) scanf("%d", &price[i][j]);
    printf("%d\n", cheapest_descent(n, price));
    return 0;
}
