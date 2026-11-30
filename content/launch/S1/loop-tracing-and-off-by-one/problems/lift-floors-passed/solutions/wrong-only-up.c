#include <stdio.h>

int main(void) {
    int a, b;
    if (scanf("%d %d", &a, &b) != 2) return 0;
    /* only the going-up loop: when a > b, f <= b is false at once and nothing is printed */
    for (int f = a; f <= b; f++) {
        if (f != a) printf(" ");
        printf("%d", f);
    }
    printf("\n");
    return 0;
}
