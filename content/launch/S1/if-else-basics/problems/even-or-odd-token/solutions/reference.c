#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    if (n % 2 == 0) {            /* test the remainder 0, which is the same for every sign */
        printf("EVEN\n");
    } else {
        printf("ODD\n");
    }
    return 0;
}
