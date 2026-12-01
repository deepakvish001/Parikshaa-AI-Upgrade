#include <stdio.h>

int main(void) {
    char first[32], surname[32];
    if (scanf("%31s %31s", first, surname) != 2) return 0;
    printf("%s, %s\n", surname, first);
    printf("%s %s\n", first, surname);
    return 0;
}
