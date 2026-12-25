#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long upto(long long top, long long k, int c) {
    if (top < 0) return 0;
    long long ways[40] = {0}, fresh[40];
    ways[1] = 1;
    long long a = top, b = k, x = top, y = k;
    int columns = 0;
    do {
        x /= 10;
        y /= 10;
        columns++;
    } while (x || y);
    for (int i = 0; i < columns; i++) {
        memset(fresh, 0, sizeof(fresh));
        for (int state = 0; state < 2 * c + 2; state++) {
            if (!ways[state]) continue;
            int run = state / 2, low = state % 2;
            for (int d = 0; d < 10; d++) {
                int longer = d + b % 10 + (run > 0) >= 10 ? run + 1 : 0;
                if (longer > c) continue;
                int fits = d < a % 10 || (d == a % 10 && low);
                fresh[longer * 2 + fits] += ways[state];
            }
        }
        memcpy(ways, fresh, sizeof(ways));
        a /= 10;
        b /= 10;
    }
    long long total = 0;
    for (int run = 0; run <= c; run++) total += ways[run * 2 + 1];
    return total;
}

/* Count the x in [l, r] for which adding k never carries more than c columns in a row. */
long long safe_tickets(long long l, long long r, long long k, int c) {
    return upto(r, k, c) - upto(l - 1, k, c);
}

int main(void) {
    long long l, r, k;
    int c;
    if (scanf("%lld %lld %lld %d", &l, &r, &k, &c) != 4) return 0;
    printf("%lld\n", safe_tickets(l, r, k, c));
    return 0;
}
