#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the position and writes the money left. */
int first_toy(int n, int money, const int* price, int* left) {
    for (int i = 0; i < n; i++) {
        if (price[i] <= money) {
            *left = money - price[i];
            return i + 1;
        }
    }
    *left = money;
    return -1;
}

int main(void) {
    int n, money;
    if (scanf("%d %d", &n, &money) != 2) return 0;
    int* price = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &price[i]);
    int left;
    int position = first_toy(n, money, price, &left);
    printf("%d %d\n", position, left);
    free(price);
    return 0;
}
