#include <stdio.h>

int main(void) {
    char name[32];
    char grade;
    if (scanf("%31s %c", name, &grade) != 2) return 0;   // the name and the grade letter are already read

    /* yahan likho: print "<name> got grade <grade>" */

    return 0;
}
