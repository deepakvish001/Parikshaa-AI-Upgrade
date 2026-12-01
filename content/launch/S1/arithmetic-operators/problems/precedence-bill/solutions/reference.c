#include <stdio.h>

int main(void) {
    int p, q, d;
    if (scanf("%d %d %d", &p, &q, &d) != 3) return 0;
    int total = p * q;
    printf("%d\n", total - total * d / 100);
    return 0;
}
