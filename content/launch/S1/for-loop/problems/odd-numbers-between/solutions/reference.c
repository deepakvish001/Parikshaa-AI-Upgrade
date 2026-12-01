#include <stdio.h>

int main(void) {
    int a, b;
    if (scanf("%d %d", &a, &b) != 2) return 0;
    int start = (a % 2 == 1) ? a : a + 1;
    for (int i = start; i <= b; i += 2) {
        if (i > start) printf(" ");
        printf("%d", i);
    }
    printf("\n");
    return 0;
}
