#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int kind, l, r;
    char last[4];
} Order;

/* table[x] holds the next state on R, G and B. Writes the answers and returns how many. */
int run_head(int s, const int table[][3], const char* border, int q, const Order* orders, int* answers) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
