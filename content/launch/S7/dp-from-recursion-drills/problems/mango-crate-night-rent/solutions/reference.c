#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int best_profit(int n, const int* prices, int rent, int fee) {
    int free_money = 0, held = -prices[0];
    for (int i = 1; i < n; i++) {
        int kept = held - rent;
        int sold = kept + prices[i] - fee;
        int bought = free_money - prices[i];
        held = kept > bought ? kept : bought;
        if (sold > free_money) free_money = sold;
    }
    return free_money;
}

int main(void) {
    int n, rent, fee;
    if (scanf("%d %d %d", &n, &rent, &fee) != 3) return 0;
    int* prices = (int*)malloc(sizeof(int) * n);
    for (int i = 0; i < n; i++) scanf("%d", &prices[i]);
    printf("%d\n", best_profit(n, prices, rent, fee));
    free(prices);
    return 0;
}
