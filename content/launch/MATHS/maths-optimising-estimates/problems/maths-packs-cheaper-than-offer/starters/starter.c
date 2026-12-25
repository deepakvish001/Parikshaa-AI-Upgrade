#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* pack i: price[i] rupees for gram[i] grams; offer k: x[k] rupees for y[k] grams. Fills lower[k] and equal[k]. */
void count_cheaper(int n, int q, const long long* price, const long long* gram, const long long* x, const long long* y,
                   int* lower, int* equal) {
    /* TODO: your code here */
    for (int k = 0; k < q; k++) lower[k] = equal[k] = 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
