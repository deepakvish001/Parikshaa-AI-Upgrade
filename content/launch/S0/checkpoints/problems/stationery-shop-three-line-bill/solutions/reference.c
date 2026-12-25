#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main(void) {
    int p; if (scanf("%d", &p) != 1) return 0;   // the price of one notebook is already read
    int q; if (scanf("%d", &q) != 1) return 0;   // the number of notebooks is already read
    int m; if (scanf("%d", &m) != 1) return 0;   // the money paid is already read

    int total = p * q;
    printf("Cost: %d x %d = %d\n", q, p, total);
    printf("Paid: %d\n", m);
    printf("Change: %d\n", m - total);
    return 0;
}
