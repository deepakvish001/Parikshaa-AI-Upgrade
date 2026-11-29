#include <stdio.h>

static long long rolls[20000];

/* roll - 1 students sit before this one; every full hall holds s of them. */
long long hall_of(long long roll, long long s) { return (roll - 1) / s + 1; }

/* Inside the hall, (roll - 1) % s students sit before this one. */
long long seat_of(long long roll, long long s) { return (roll - 1) % s + 1; }

int main(void) {
    long long h, s;
    int q;
    if (scanf("%lld %lld %d", &h, &s, &q) != 3) return 0;
    for (int i = 0; i < q; i++) scanf("%lld", &rolls[i]);
    for (int i = 0; i < q; i++) printf("%lld %lld\n", hall_of(rolls[i], s), seat_of(rolls[i], s));
    return 0;
}
