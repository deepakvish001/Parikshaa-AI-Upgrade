#include <stdio.h>

int main(void) {
    int m;
    if (scanf("%d", &m) != 1) return 0;
    /* from the highest line down: each rung may assume every rung above it was false */
    if (m >= 90) {
        printf("A\n");
    } else if (m >= 75) {
        printf("B\n");
    } else if (m >= 60) {
        printf("C\n");
    } else if (m >= 33) {
        printf("D\n");
    } else {
        printf("F\n");
    }
    return 0;
}
