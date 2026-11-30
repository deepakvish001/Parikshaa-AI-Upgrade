#include <stdio.h>

int main(void) {
    char name[32];
    int cups;
    if (scanf("%31s %d", name, &cups) != 2) return 0;   // the name and the number of cups are already read

    /* yahan likho: print the 3 lines of the slip for name and cups */

    return 0;
}
