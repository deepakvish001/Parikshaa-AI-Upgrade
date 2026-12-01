#include <stdio.h>

int main(void) {
    char first[8], surname[8];
    if (scanf("%7s %7s", first, surname) != 2) return 0;   // a name longer than 7 letters is cut
    printf("%s, %s\n", surname, first);
    printf("%s %s\n", first, surname);
    return 0;
}
