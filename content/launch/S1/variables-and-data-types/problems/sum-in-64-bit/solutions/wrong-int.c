#include <stdio.h>

int main(void) {
    int a, b;   /* each input fits in int, but the sum may not */
    if (scanf("%d %d", &a, &b) != 2) return 0;
    printf("Total: %d\n", a + b);
    return 0;
}
