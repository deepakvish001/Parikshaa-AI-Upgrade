#include <stdio.h>

/* Print the answer lines, for example "4 friends pay 167" and "2 friends pay 166".
   When the bill splits exactly, print only one line. */
void split_bill(long long T, long long n) {
    /* TODO: your code here */
}

int main(void) {
    long long T, n;
    if (scanf("%lld %lld", &T, &n) != 2) return 0;
    split_bill(T, n);
    return 0;
}
