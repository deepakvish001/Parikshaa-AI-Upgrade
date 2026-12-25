#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { int unused; } Pool;
Pool* pool_new(void) { return NULL; }
int pool_join(Pool* a, int id) { return 0; }
int pool_leave(Pool* a, int id) { return 0; }
int pool_pick(Pool* a, int r) { return -1; }

int main(void) {
    /* read the input, solve, print */
    return 0;
}
