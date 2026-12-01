#include <stdio.h>

int main(void) {
    char c;
    if (scanf(" %c", &c) != 1) return 0;   /* the character is already read */

    /* yahan likho: use switch on c to print the value of the capital Roman letter (I V X L C D M); for any other character print INVALID */

    return 0;
}
