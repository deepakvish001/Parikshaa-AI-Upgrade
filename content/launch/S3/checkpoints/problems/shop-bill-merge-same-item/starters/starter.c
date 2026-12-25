#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    char name[11];
    int qty;
    int first;
} Line;

static int by_name(const void* x, const void* y) {
    const Line* a = x;
    const Line* b = y;
    int c = strcmp(a->name, b->name);
    return c ? c : a->first - b->first;
}

static int by_first(const void* x, const void* y) {
    return ((const Line*)x)->first - ((const Line*)y)->first;
}

/* Rewrites lines as the clean bill and returns the number of its rows. */
int clean_bill(int n, Line* lines) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
