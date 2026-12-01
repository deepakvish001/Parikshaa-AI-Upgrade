#include <stdio.h>

int main(void) {
    long long x, tax;
    if (scanf("%lld", &x) != 1) return 0;
    if (x > 1000000) {
        tax = 50000 + (x - 1000000) * 20 / 100;   /* slabs 2 and 3 are full: 20000 + 30000 */
    } else if (x > 700000) {
        tax = 20000 + (x - 700000) * 10 / 100;    /* slab 2 is full: 20000 */
    } else if (x > 300000) {
        tax = (x - 300000) * 5 / 100;
    } else {
        tax = 0;
    }
    printf("%lld\n", tax);
    return 0;
}
