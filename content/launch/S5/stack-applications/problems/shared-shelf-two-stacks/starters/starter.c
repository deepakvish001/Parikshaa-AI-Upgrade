#include <stdio.h>
#include <string.h>

/* One shelf: an array a of cap slots shared by two stacks.
   Aman (side 0) fills it from the left end, Bilal (side 1) from the right end. */
static int a[100000];
static int cap = 0, sa = 0, sb = 0; /* sa, sb = how many books Aman and Bilal have */

/* Put book x on top of this side's stack. Return 0 if the shelf is full, else 1. */
int put_book(int side, int x) {
    /* TODO: your code here */
    return 0;
}

/* Take this side's top book and return its number, or -1 if this side has no book. */
int take_book(int side) {
    /* TODO: your code here */
    return -1;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
