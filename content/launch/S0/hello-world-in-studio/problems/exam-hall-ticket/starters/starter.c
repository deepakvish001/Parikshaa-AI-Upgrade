#include <stdio.h>

int main(void) {
    char name[32];
    int roll, room;
    if (scanf("%31s %d %d", name, &roll, &room) != 3) return 0;   // name, roll and room are already read

    /* yahan likho: print the 3 lines of the hall ticket for name, roll and room */

    return 0;
}
