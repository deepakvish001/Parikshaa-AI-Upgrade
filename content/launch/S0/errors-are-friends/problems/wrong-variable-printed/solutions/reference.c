#include <stdio.h>

int main(void) {
    char city[32];
    int pin;
    if (scanf("%31s %d", city, &pin) != 2) return 0;
    printf("City: %s\n", city);
    printf("PIN: %d\n", pin);
    return 0;
}
