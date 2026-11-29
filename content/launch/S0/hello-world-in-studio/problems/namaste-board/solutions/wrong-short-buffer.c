#include <stdio.h>

int main(void) {
    char name[8];
    if (scanf("%7s", name) != 1) return 0;   // keeps at most 7 letters of a longer name
    printf("Namaste, %s!\n", name);
    return 0;
}
