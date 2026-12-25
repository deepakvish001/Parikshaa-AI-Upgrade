#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int fewest_coins(int m, const int* coins, long long amount) {
    long long reach = 0;
    int used = 0;
    int bought = 0;
    while (reach < amount) {
        if (used < m && coins[used] <= reach + 1) {
            reach += coins[used];
            used++;
        } else {
            reach += reach + 1;
            bought++;
        }
    }
    return bought;
}

int main(void) {
    int m;
    long long amount;
    if (scanf("%d %lld", &m, &amount) != 2) return 0;
    int* coins = malloc(m * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d", &coins[i]);
    printf("%d\n", fewest_coins(m, coins, amount));
    free(coins);
    return 0;
}
