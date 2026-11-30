#include <stdio.h>

int main(void) {
    char item[32];
    int price;
    char kind;
    if (scanf("%31s %d%c", item, &price, &kind) != 3) return 0;   /* %c takes the space */
    printf("%s | Rs %d | %c\n", item, price, kind);
    return 0;
}
