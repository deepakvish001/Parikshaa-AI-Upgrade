#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main(void) {
    int coins;    // the child's coins are already read
    int price;    // the coins for one game are already read
    if (scanf("%d %d", &coins, &price) != 2) return 0;

    int games = coins / price;
    int rest = coins - games * price;
    printf("Games: %d\n", games);
    printf("Coins left: %d\n", rest);
    return 0;
}
