#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int taller_first(const void* a, const void* b) {
    int x = *(const int*)a, y = *(const int*)b;
    return (x < y) - (x > y);
}

/* heaps: mangoes in each heap. Returns the most money for exactly k sales. */
long long most_money(int* heaps, int n, long long k) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
