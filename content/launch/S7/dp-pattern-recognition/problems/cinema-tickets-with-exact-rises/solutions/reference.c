#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long ways[19][10][20];
static long long upto(long long x, int k) {
    if (x == 0) return 0;
    char s[24];
    sprintf(s, "%lld", x);
    int n = (int)strlen(s);
    long long total = 0;
    for (int len = 1; len < n; len++)
        for (int first = 1; first < 10; first++) total += ways[len - 1][first][k];
    int used = 0, prevd = 10;
    for (int i = 0; i < n; i++) {
        int cur = s[i] - '0';
        for (int d = i == 0 ? 1 : 0; d < cur; d++) {
            int need = k - used - (d > prevd);
            if (need >= 0) total += ways[n - 1 - i][d][need];
        }
        used += cur > prevd;
        prevd = cur;
    }
    return total + (used == k);
}
long long count_tickets(long long a, long long b, int k) {
    for (int last = 0; last < 10; last++) ways[0][last][0] = 1;
    for (int len = 1; len < 19; len++)
        for (int last = 0; last < 10; last++)
            for (int need = 0; need < 19; need++) {
                long long sum = 0;
                for (int d = 0; d < 10; d++)
                    if (need - (d > last) >= 0) sum += ways[len - 1][d][need - (d > last)];
                ways[len][last][need] = sum;
            }
    return upto(b, k) - upto(a - 1, k);
}

int main(void) {
    long long a, b;
    int k;
    if (scanf("%lld %lld %d", &a, &b, &k) != 3) return 0;
    printf("%lld\n", count_tickets(a, b, k));
    return 0;
}
