#include <stdio.h>

char digits[32];  /* the digits written so far for the current number */
int len = 0;

/* Append the digits of n to digits, last digit first, as text (keep every zero).
   Use recursion (no loop). Base case: n < 10. Recursive case: last digit, then n / 10.
   To append a digit d (0..9): digits[len++] = (char)('0' + d); */
void write_reversed(long long n) {
    /* TODO: your code here */
    return;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long n;
        scanf("%lld", &n);
        len = 0;
        write_reversed(n);
        digits[len] = '\0';
        puts(digits);
    }
    return 0;
}
