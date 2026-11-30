#include <stdio.h>

int main(void) {
    char name[32];
    if (scanf("%31s", name) != 1) return 0;
    printf("Dear %s,\n", name);
    printf("\n");
    printf("Your result is ready.\n");
    printf("\n");
    printf("Principal\n");
    return 0;
}
