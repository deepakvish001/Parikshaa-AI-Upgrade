#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* p, const void* q) {
    long long a = *(const long long*)p, b = *(const long long*)q;
    return a < b ? -1 : a > b;
}

/* Fill x (0-based); return 0 when no values work. */
int ladle_plan(int n, const long long* a, const long long* b, long long* x) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
