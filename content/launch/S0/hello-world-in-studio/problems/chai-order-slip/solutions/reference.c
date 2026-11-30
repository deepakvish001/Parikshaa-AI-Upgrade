#include <stdio.h>

int main(void) {
    char name[32];
    int cups;
    if (scanf("%31s %d", name, &cups) != 2) return 0;
    printf("Order for: %s\n", name);
    printf("Cups: %d\n", cups);
    printf("Thank you!\n");
    return 0;
}
