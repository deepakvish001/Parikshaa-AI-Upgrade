#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* a, const void* b) {
    long long x = *(const long long*)a, y = *(const long long*)b;
    return (x > y) - (x < y);
}


/* card holds n numbers. Write the final row and return the number of picks. */
long long settle_cards(int n, const long long* card, long long* row) {
    /* TODO: your code here */
    for (int i = 0; i < n; i++) row[i] = card[i];
    return 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
