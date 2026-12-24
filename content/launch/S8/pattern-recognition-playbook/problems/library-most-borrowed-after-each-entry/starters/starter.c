#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* a, const void* b) {
    return (*(const int*)a > *(const int*)b) - (*(const int*)a < *(const int*)b);
}

/* Writes into screen what shows after each entry. */
void top_books(int q, const char* sign, const int* x, int* screen) {
    /* TODO: your code here */
    for (int i = 0; i < q; i++) screen[i] = 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
