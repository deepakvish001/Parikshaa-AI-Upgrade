#include <stdio.h>

int main(void) {
    int a, b;
    if (scanf("%d %d", &a, &b) != 2) return 0;
    int bigger = a;              /* start with a guess */
    if (b > bigger) {            /* compare directly; never by subtracting */
        bigger = b;
    }
    printf("%d\n", bigger);
    return 0;
}
