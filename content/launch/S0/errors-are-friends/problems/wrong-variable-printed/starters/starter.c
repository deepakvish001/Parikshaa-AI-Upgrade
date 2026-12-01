#include <stdio.h>

int main(void) {
    char city[32];
    int pin;
    if (scanf("%31s %d", city, &pin) != 2) return 0;   // the city and the PIN code are already read

    // this runs, but gives a Wrong Answer: find and fix the bug
    printf("City: %s\n", city);
    printf("PIN: %s\n", city);

    return 0;
}
