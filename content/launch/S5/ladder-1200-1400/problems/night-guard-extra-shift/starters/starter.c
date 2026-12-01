#include <stdio.h>
#include <stdlib.h>

typedef struct {
    long long a, b;
} Shift;

/* shifts[i]: a guard covers minutes a .. b - 1. The night is minutes 0 .. T - 1.
   One extra guard covers D minutes in a row, starting at a whole minute x with 0 <= x <= T - D.
   Return the largest number of covered minutes. */
long long best_cover(Shift *shifts, int n, long long T, long long D) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
