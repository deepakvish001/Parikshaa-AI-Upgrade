#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define M 998244353LL

typedef struct {
    int v, w;
} Event;

static int by_value(const void* x, const void* y) {
    int a = ((const Event*)x)->v, b = ((const Event*)y)->v;
    return (a > b) - (a < b);
}

/* size[i] is the number of sectors of wheel i; values holds all the wheels one after another. */
int biggest_prize(int n, const int* size, int top, const int* values) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
