#include <stdio.h>

int main(void) {
    int n;                      /* int with %d: only the low 32 bits of a big number are kept */
    if (scanf("%d", &n) != 1) return 0;
    if (n > 0) {
        printf("POSITIVE\n");
    } else if (n < 0) {
        printf("NEGATIVE\n");
    } else {
        printf("ZERO\n");
    }
    return 0;
}
