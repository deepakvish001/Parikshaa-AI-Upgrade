#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* price[0] is the price of digit 1. Writes the number, as text, into answer (room for 5001 characters). */
void largest_number(const int* price, int budget, char* answer) {
    int* most = (int*)malloc((budget + 1) * sizeof(int));
    most[0] = 0;
    for (int money = 1; money <= budget; money++) {
        int longest = -1;
        for (int i = 0; i < 9; i++) {
            int cost = price[i];
            if (cost <= money && most[money - cost] >= 0 && most[money - cost] + 1 > longest) longest = most[money - cost] + 1;
        }
        most[money] = longest;
    }
    if (most[budget] <= 0) {
        strcpy(answer, "0");
        free(most);
        return;
    }
    int length = 0;
    int money = budget;
    while (money > 0) {
        for (int d = 9; d >= 1; d--) {
            int cost = price[d - 1];
            if (cost <= money && most[money - cost] == most[money] - 1) {
                answer[length++] = (char)('0' + d);
                money -= cost;
                break;
            }
        }
    }
    answer[length] = '\0';
    free(most);
}

int main(void) {
    int budget, price[9];
    if (scanf("%d", &budget) != 1) return 0;
    for (int i = 0; i < 9; i++) scanf("%d", &price[i]);
    char answer[5002];
    largest_number(price, budget, answer);
    puts(answer);
    return 0;
}
