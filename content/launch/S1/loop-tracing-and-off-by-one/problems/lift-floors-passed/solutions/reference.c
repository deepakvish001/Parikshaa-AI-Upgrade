#include <stdio.h>

int main(void) {
    int a, b;
    if (scanf("%d %d", &a, &b) != 2) return 0;
    if (a <= b) {
        for (int f = a; f <= b; f++) {         /* going up: a, a + 1, ..., b */
            if (f != a) printf(" ");
            printf("%d", f);
        }
    } else {
        for (int f = a; f >= b; f--) {         /* going down: a, a - 1, ..., b */
            if (f != a) printf(" ");
            printf("%d", f);
        }
    }
    printf("\n");
    return 0;
}
