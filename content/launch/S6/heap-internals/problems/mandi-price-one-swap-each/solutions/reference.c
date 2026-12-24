#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* price[0] is spot 1. Changes the array and returns the number of swaps. */
int one_round(int* price, int n) {
    int swaps = 0;
    for (int i = n / 2 - 1; i >= 0; i--) {
        int c = 2 * i + 1;
        if (c + 1 < n && price[c + 1] < price[c]) c++;
        if (price[c] < price[i]) {
            int held = price[i];
            price[i] = price[c];
            price[c] = held;
            swaps++;
        }
    }
    return swaps;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* price = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &price[i]);
    printf("%d\n", one_round(price, n));
    for (int i = 0; i < n; i++) printf("%d ", price[i]);
    printf("\n");
    free(price);
    return 0;
}
