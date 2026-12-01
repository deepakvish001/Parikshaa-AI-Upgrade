#include <stdio.h>

int main(void) {
    int d;
    if (scanf("%d", &d) != 1) return 0;   /* the day number is already read */

    /* yahan likho: a switch on d with case 1 (Monday) to case 7 (Sunday), a break after each case, and default for INVALID */

    return 0;
}
