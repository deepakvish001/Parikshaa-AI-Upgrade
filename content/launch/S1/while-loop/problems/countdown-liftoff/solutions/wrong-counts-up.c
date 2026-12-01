#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    /* counts up from 1 by habit: every number is there, but in the wrong order */
    int i = 1;
    while (i <= n) {
        printf("%d\n", i);
        i++;
    }
    printf("LIFTOFF\n");
    return 0;
}
