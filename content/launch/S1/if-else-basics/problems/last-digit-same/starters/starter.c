#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int a, b;
    if (scanf("%d %d", &a, &b) != 2) return 0;   /* the 2 amounts are already read (a minus sign means a loss) */

    /* yahan likho: take the last digit of each number with abs(x) % 10; if the 2 digits are equal print SAME, else print DIFFERENT */

    return 0;
}
