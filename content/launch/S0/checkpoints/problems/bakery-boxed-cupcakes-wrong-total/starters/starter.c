#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main(void) {
    int p; if (scanf("%d", &p) != 1) return 0;   // the price of one cupcake is already read
    int b; if (scanf("%d", &b) != 1) return 0;   // the price of one box is already read
    int n; if (scanf("%d", &n) != 1) return 0;   // the number of cupcakes is already read

    // this gives a wrong total: find and fix the bug
    int total = p + b * n;
    printf("%d\n", total);
    return 0;
}
