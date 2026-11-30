#include <stdio.h>

int main(void) {
    char item[32];
    int qty, price;
    if (scanf("%31s %d %d", item, &qty, &price) != 3) return 0;
    printf("Item\tQty\tPrice\n");
    printf("%s\t%d\t%d\n", item, qty, price);
    return 0;
}
