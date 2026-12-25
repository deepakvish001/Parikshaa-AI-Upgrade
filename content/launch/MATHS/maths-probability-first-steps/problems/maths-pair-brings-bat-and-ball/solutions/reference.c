#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long gcd_of(long long x, long long y) {
    return y == 0 ? x : gcd_of(y, x % y);
}

static long long pairs_of(long long k) {
    return k * (k - 1) / 2;
}

/* Writes p and q: the probability that a random pair can start a game. */
void play_chance(const char* bat, const char* ball, long long* p, long long* q) {
    long long no_bat = 0, no_ball = 0, neither = 0, n = 0;
    for (; bat[n]; n++) {
        no_bat += bat[n] == '0';
        no_ball += ball[n] == '0';
        neither += bat[n] == '0' && ball[n] == '0';
    }
    long long total = pairs_of(n);
    long long good = total - pairs_of(no_bat) - pairs_of(no_ball) + pairs_of(neither);
    long long g = gcd_of(good, total);
    *p = good / g;
    *q = total / g;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    char* bat = (char*)malloc(n + 1);
    char* ball = (char*)malloc(n + 1);
    scanf("%s %s", bat, ball);
    long long p, q;
    play_chance(bat, ball, &p, &q);
    printf("%lld %lld\n", p, q);
    free(bat);
    free(ball);
    return 0;
}
