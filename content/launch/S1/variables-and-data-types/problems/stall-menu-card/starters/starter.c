#include <stdio.h>

int main(void) {
    char item[32];
    int price;
    char kind;
    if (scanf("%31s %d %c", item, &price, &kind) != 3) return 0;   // the 3 values are already read

    /* yahan likho: print the card, like Samosa | Rs 15 | V */

    return 0;
}
