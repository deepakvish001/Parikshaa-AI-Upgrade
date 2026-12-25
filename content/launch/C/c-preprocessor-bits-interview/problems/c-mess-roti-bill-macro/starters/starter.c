#include <stdio.h>

// TODO: define the macro BILL(r)
#define BILL(r) 0

int smallest = BILL(0);

int main(void) {
    int a, b, k;
    if (scanf("%d %d %d", &a, &b, &k) != 3) return 0;
    printf("%d %d %d ", smallest, BILL(a), BILL(a + b));
    printf("%d %d %d\n", 1000 - BILL(a), BILL(b) * k, BILL(a > b ? a : b));
    return 0;
}
