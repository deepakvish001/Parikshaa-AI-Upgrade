#include <stdio.h>

/* Return the gcd of a and b with Euclid's rule. */
long long gcd_of(long long a, long long b) {
    /* TODO: your code here */
    return 1;
}

/* Print the fraction p/q in lowest terms, as "p/q" and a newline.
   Tip: divide both sides by gcd_of(p, q). */
void print_lowest(long long p, long long q) {
    /* TODO: your code here */
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long p, q;
        scanf("%lld %lld", &p, &q);
        print_lowest(p, q);
    }
    return 0;
}
