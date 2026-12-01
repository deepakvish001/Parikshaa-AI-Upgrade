#include <stdio.h>

int main(void) {
    int x;
    if (scanf("%d", &x) != 1) return 0;   /* the order amount in rupees is already read */

    /* yahan likho: if x is 499 or more print FREE and then x; otherwise print FEE 40 and then x + 40 */

    return 0;
}
