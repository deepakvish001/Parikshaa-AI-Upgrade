#include <stdio.h>

/* Everyone pays the same base share; the leftover rupees go one each to the first r friends.
   Prints the answer lines. */
void split_bill(long long T, long long n) {
    long long base = T / n;
    long long r = T % n;
    if (r > 0) {
        printf("%lld friends pay %lld\n", r, base + 1);
        printf("%lld friends pay %lld\n", n - r, base);
    } else {
        printf("%lld friends pay %lld\n", n, base);
    }
}

int main(void) {
    long long T, n;
    if (scanf("%lld %lld", &T, &n) != 2) return 0;
    split_bill(T, n);
    return 0;
}
