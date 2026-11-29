#include <stdio.h>

int main(void) {
    int p, x, y;
    if (scanf("%d %d %d", &p, &x, &y) != 3) return 0;
    int priceA = p - x;
    int priceB = p - p * y / 100;     /* p * y is at most 10^8, so int is safe */
    if (priceB < priceA) {
        printf("B\n%d\n", priceB);
    } else {
        printf("A\n%d\n", priceA);   /* a tie also lands here, so A wins ties */
    }
    return 0;
}
