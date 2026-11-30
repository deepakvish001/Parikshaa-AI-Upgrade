#include <stdio.h>

int main(void) {
    int choice;
    int orders = 0;
    int bill = 0;
    do {
        if (scanf("%d", &choice) != 1) break;
        int price = 0;
        if (choice == 1) {
            price = 10;
        } else if (choice == 2) {
            price = 15;
        } else if (choice == 3) {
            price = 20;
        }
        if (price > 0) {
            orders++;
            bill += price;
        }
    } while (choice != 0);
    printf("%d %d\n", orders, bill);
    return 0;
}
