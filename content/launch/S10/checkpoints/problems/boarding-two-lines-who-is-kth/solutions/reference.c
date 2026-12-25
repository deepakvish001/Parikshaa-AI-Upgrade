#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long from_a(long long m, long long p, long long q, long long a, long long b) {
    long long rest = m % (a + b);
    long long x = m / (a + b) * a + (rest < a ? rest : a);
    if (x > p) x = p;
    return x > m - q ? x : m - q;
}

/* Writes the line ('A' or 'B') and the number of the k-th passenger. */
void who_is_kth(long long p, long long q, long long a, long long b, long long k, char* line, long long* number) {
    long long x = from_a(k, p, q, a, b);
    if (x > from_a(k - 1, p, q, a, b)) {
        *line = 'A';
        *number = x;
    } else {
        *line = 'B';
        *number = k - x;
    }
}

int main(void) {
    long long p, q, a, b;
    int n;
    if (scanf("%lld %lld %lld %lld %d", &p, &q, &a, &b, &n) != 5) return 0;
    while (n--) {
        long long k, number;
        char line;
        scanf("%lld", &k);
        who_is_kth(p, q, a, b, k, &line, &number);
        printf("%c %lld\n", line, number);
    }
    return 0;
}
