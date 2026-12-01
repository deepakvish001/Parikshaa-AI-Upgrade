#include <stdio.h>

int main(void) {
    char c;
    if (scanf(" %c", &c) != 1) return 0;   /* the signal letter is already read */

    /* yahan likho: a switch on c: case 'R' STOP, case 'Y' WAIT, case 'G' GO, each with break; default INVALID (small letters too) */

    return 0;
}
