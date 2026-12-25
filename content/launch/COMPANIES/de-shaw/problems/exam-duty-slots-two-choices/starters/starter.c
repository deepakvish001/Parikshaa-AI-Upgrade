#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int *A, *B;
static long long* W;
static long long pay(int i, int slot) {
    return slot == B[i] && A[i] != B[i] ? W[i] : 0;
}
/* Teacher i may take slot A[i] for free or B[i] for W[i]. Returns the smallest total, or -1. */
long long cheapest_duty(int n, int m) {
    /* TODO: your code here */
    return 0;
}
int main(void) {
    /* read the input, solve, print */
    return 0;
}
