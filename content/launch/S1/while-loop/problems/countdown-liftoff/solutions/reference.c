#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int i = n;
    while (i >= 1) {            /* keep going while a number is left */
        printf("%d\n", i);
        i--;
    }
    printf("LIFTOFF\n");
    return 0;
}
