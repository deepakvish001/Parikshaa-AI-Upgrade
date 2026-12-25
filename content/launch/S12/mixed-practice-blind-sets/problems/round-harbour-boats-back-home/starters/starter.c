#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int primes_of(long long x, long long* p_out, int* k_out) {
    int count_found = 0;
    for (long long p = 2; p * p <= x; p += p == 2 ? 1 : 2) {
        int k = 0;
        while (x % p == 0) {
            x /= p;
            k++;
        }
        if (k) {
            p_out[count_found] = p;
            k_out[count_found++] = k;
        }
    }
    if (x > 1) {
        p_out[count_found] = x;
        k_out[count_found++] = 1;
    }
    return count_found;
}

/* Return the number of lamps over D evenings modulo 1000000007. */
long long lucky_total(long long n, long long a, long long D) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
