#include <stdio.h>

int main(void) {
    char name[32];
    if (scanf("%31s", name) != 1) return 0;
    printf("Welcome, %s!\n", name);
    return 0;
}
