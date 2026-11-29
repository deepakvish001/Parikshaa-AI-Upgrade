#include <stdio.h>

int main(void) {
    int p;
    if (scanf("%d", &p) != 1) return 0;   /* the right PIN is already read; read each try inside your loop with scanf */

    /* yahan likho: tries = 0; do { tries++, read a try } while (it is wrong and tries < 3); after the loop print OPEN and tries if the last try is right, else BLOCKED */

    return 0;
}
