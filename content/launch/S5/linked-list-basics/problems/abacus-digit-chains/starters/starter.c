#include <stdio.h>
#include <stdlib.h>

/* Keep the digits as linked lists in an array pool: val[k], nxt[k], -1 = none. */
#define POOL (1 << 19)
static int val[POOL], nxt[POOL];

/* a and b are the heads of two digit lists, units digit first.
   Return the head of a new list with the digits of a + b, units digit first. */
int add_lists(int a, int b) {
    /* TODO: your code here */
    return -1;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
