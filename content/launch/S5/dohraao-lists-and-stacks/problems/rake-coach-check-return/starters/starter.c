#include <stdio.h>

/* Coaches are 1 to n, coach 1 next to the engine at the start. Every function must be O(1). */

/* Coach x leaves the rake for the pit line. It is in the rake now. */
void detach_coach(int x) {
    /* TODO: your code here */
}

/* The coach that went to the pit line last (and is still out) comes back to its old place.
   Return its number, or 0 if no coach is out (then nothing happens). */
int put_back(void) {
    /* TODO: your code here */
    return 0;
}

/* Write the coach in front of x and the coach behind x, with 0 for "none". x is in the rake. */
void neighbours(int x, int *front, int *behind) {
    /* TODO: your code here */
    *front = -1;
    *behind = -1;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
