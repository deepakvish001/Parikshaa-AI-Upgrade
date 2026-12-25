#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* price is a string of digits. Change it in place into the largest string after at most one swap. */
void best_price(char* price) {
    int length = (int)strlen(price);
    int best = length - 1, left = -1, right = -1;
    for (int i = length - 1; i >= 0; i--) {
        if (price[i] > price[best]) {
            best = i;
        } else if (price[i] < price[best]) {
            left = i;
            right = best;
        }
    }
    if (left >= 0) {
        char t = price[left];
        price[left] = price[right];
        price[right] = t;
    }
}

int main(void) {
    static char price[100005];
    if (scanf("%100004s", price) != 1) return 0;
    best_price(price);
    puts(price);
    return 0;
}
