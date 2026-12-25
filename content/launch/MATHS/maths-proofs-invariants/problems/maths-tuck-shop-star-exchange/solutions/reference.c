#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* have has m numbers, rate has m - 1. Writes the trades and the cards left. */
void trade_stars(int m, const long long* have, const long long* rate, long long* trades, long long* left) {
    long long done = 0, kept = 0, carry = 0;
    for (int i = 0; i < m - 1; i++) {
        long long c = have[i] + carry;
        carry = c / rate[i];
        done += carry;
        kept += c % rate[i];
    }
    *trades = done;
    *left = kept + have[m - 1] + carry;
}

int main(void) {
    static long long have[40005], rate[40005];
    int m;
    if (scanf("%d", &m) != 1) return 0;
    for (int i = 0; i < m; i++) scanf("%lld", &have[i]);
    for (int i = 0; i < m - 1; i++) scanf("%lld", &rate[i]);
    long long trades, left;
    trade_stars(m, have, rate, &trades, &left);
    printf("%lld %lld\n", trades, left);
    return 0;
}
