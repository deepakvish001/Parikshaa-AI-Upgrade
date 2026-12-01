#include <stdio.h>

int main(void) {
    char name[32];
    int age;
    if (scanf("%31s %d", name, &age) != 2) return 0;   // the name and the age are already read

    /* yahan likho: print the 2 lines of the banner for name and age */

    return 0;
}
