#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* a, const void* b) {
    long long x = *(const long long*)a, y = *(const long long*)b;
    return (x > y) - (x < y);
}

/* shift i is (s[i], e[i]). Writes the first minute and the length. */
void weak_stretch(int m, int k, int n, const int* s, const int* e, int* out_start, int* out_length) {
    /* TODO: your code here */
    *out_start = -1;
    *out_length = 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
