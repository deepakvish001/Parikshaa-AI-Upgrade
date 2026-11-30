#include <stdio.h>

static long long rolls[20000];

/* Return the hall (1-based) of this roll number. Every hall has s seats. */
long long hall_of(long long roll, long long s) {
    /* TODO: your code here */
    return 0;
}

/* Return the seat (1-based) of this roll number inside its hall. */
long long seat_of(long long roll, long long s) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    long long h, s;
    int q;
    if (scanf("%lld %lld %d", &h, &s, &q) != 3) return 0;
    for (int i = 0; i < q; i++) scanf("%lld", &rolls[i]);
    for (int i = 0; i < q; i++) printf("%lld %lld\n", hall_of(rolls[i], s), seat_of(rolls[i], s));
    return 0;
}
