#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Return 'A' or 'B': who serves the next point at the score a : b. */
char server_next(long long k, long long m, long long a, long long b) {
    long long points = a + b;
    long long moves = (a >= m && b >= m) ? 2 * m / k + points - 2 * m : points / k;
    return moves % 2 == 0 ? 'A' : 'B';
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long k, m, a, b;
        if (scanf("%lld %lld %lld %lld", &k, &m, &a, &b) != 4) return 0;
        printf("%c\n", server_next(k, m, a, b));
    }
    return 0;
}
