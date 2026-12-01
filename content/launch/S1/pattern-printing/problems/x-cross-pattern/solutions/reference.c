#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 1; i <= n; i++) {
        int other = n + 1 - i;
        int last;
        if (i > other) {
            last = i;
        } else {
            last = other;
        }
        for (int j = 1; j <= last; j++) {
            if (j == i || j == other) {
                printf("*");
            } else {
                printf(" ");
            }
        }
        printf("\n");
    }
    return 0;
}
