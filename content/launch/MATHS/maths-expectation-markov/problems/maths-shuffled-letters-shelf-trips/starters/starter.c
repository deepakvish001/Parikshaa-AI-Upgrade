#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* a, const void* b) {
    int x = *(const int*)a, y = *(const int*)b;
    return (x > y) - (x < y);
}

// v holds n village codes. Put the answer, in lowest terms, into *p and *q.
void shelf_trips(int n, int* v, long long* p, long long* q) {
    // TODO: your code here
    *p = 0;
    *q = 1;
}

int main(void) {
    // read the input, solve, print
    return 0;
}
