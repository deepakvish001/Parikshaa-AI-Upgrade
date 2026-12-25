#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { int a, b; } Person;

int by_walk(const void* x, const void* y) {
    return ((const Person*)y)->b - ((const Person*)x)->b;
}

long long last_arrival(int n, const int* a, const int* b) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
