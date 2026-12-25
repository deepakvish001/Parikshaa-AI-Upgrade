#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long empty_seats(long long n, long long a, long long b) {
    long long m = n - 1, total = 0, k = a;
    while (k <= b) {
        long long q = m / k;
        long long end = q == 0 ? b : (m / q < b ? m / q : b);
        long long first = (q + 1) * k - n;
        long long last = (q + 1) * end - n;
        total += (first + last) * (end - k + 1) / 2;
        k = end + 1;
    }
    return total;
}

int main(void) {
    long long n, a, b;
    if (scanf("%lld %lld %lld", &n, &a, &b) != 3) return 0;
    printf("%lld\n", empty_seats(n, a, b));
    return 0;
}
