#include <stdio.h>

int main(void) {
    int p, q, d;
    if (scanf("%d %d %d", &p, &q, &d) != 3) return 0;
    int total = p * q;
    int discount = total / 100 * d;   /* divides first: the part after the point is lost before * d */
    printf("%d\n", total - discount);
    return 0;
}
