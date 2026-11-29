#include <stdio.h>

int main(void) {
    char city[8];
    int pin = 0;
    scanf("%7s", city);   // keeps at most 7 letters; the rest of a long city is left behind
    scanf("%d", &pin);    // then fails on those leftover letters, so pin stays 0
    printf("City: %s\n", city);
    printf("PIN: %d\n", pin);
    return 0;
}
