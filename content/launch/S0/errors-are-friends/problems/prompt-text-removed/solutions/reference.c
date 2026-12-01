#include <stdio.h>

int main(void) {
    int a;
    if (scanf("%d", &a) != 1) return 0;
    printf("Age: %d\n", a);
    return 0;
}
