#include <stdio.h>

int main(void) {
    int L, D;
    if (scanf("%d %d", &L, &D) != 2) return 0;
    if (L > D) {                 /* above the danger mark */
        printf("ALERT\n");
        printf("%d\n", L - D);
    } else {                     /* at the mark or below it */
        printf("SAFE\n");
        printf("%d\n", D - L);
    }
    return 0;
}
