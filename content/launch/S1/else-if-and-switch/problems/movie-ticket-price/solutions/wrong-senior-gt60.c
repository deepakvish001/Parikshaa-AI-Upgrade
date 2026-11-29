#include <stdio.h>

int main(void) {
    int age, d, h;
    if (scanf("%d %d %d", &age, &d, &h) != 3) return 0;
    int price;
    if (age < 12) {
        price = 100;
    } else if (age > 60) {        /* > instead of >=: a person of exactly 60 pays the adult price */
        price = 120;
    } else {
        price = (d == 6 || d == 7) ? 200 : 150;
    }
    if (h >= 22) {
        price = price - 30;
    }
    printf("%d\n", price);
    return 0;
}
