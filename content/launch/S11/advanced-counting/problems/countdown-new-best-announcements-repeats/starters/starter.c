#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value_down(const void* a, const void* b) {
    int x = *(const int*)a, y = *(const int*)b;
    return (x < y) - (x > y);
}

/* n ratings, exactly k shouts. Returns the number of different orders modulo 1000000007. */
long long count_orders(int n, int k, const int* rating) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
