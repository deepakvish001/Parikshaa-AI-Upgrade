#include <stdio.h>

int main(void) {
    char item[32];
    int p;
    if (scanf("%31s %d", item, &p) != 2) return 0;   // the item name and the price are already read

    /* yahan likho: print the price tag for item and p */

    return 0;
}
