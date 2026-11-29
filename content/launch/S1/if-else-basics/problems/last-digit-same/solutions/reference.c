#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int a, b;
    if (scanf("%d %d", &a, &b) != 2) return 0;
    int da = abs(a) % 10;        /* last digit of a, sign removed first */
    int db = abs(b) % 10;
    if (da == db) {
        printf("SAME\n");
    } else {
        printf("DIFFERENT\n");
    }
    return 0;
}
