#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 1; i <= n; i++) {
        int spaces = i - 1;
        int stars = 2 * (n - i);   /* forgets the + 1: every row is 1 star short and the last row is empty */
        for (int s = 0; s < spaces; s++) {
            printf(" ");
        }
        for (int s = 0; s < stars; s++) {
            printf("*");
        }
        printf("\n");
    }
    return 0;
}
