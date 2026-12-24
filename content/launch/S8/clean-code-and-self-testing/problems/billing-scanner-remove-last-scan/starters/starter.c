#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int code, price, at;
} Entry;

static int byCodeThenPlace(const void* a, const void* b) {
    const Entry* x = a;
    const Entry* y = b;
    if (x->code != y->code) return x->code < y->code ? -1 : 1;
    return x->at - y->at;
}

/* ops[i] is '+' or '-'; prices[i] is 0 for '-'. Writes amount, items and wrong removals into result. */
void bill_summary(int n, const char* ops, const int* codes, const int* prices, long long* result) {
    /* TODO: your code here */
    result[0] = result[1] = result[2] = 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
