#include <stdio.h>

int main(void) {
    char name[32];
    if (scanf("%31s", name) != 1) return 0;
    printf("Good morning, %s\n", name);
    printf("Your class starts at 9\n");
    return 0;
}
