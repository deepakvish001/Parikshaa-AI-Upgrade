#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* a join on day 1, then r times the day before. Return the first day with total >= goal. */
long long first_day(long long a, long long r, long long goal) {
    if (r == 1) return (goal + a - 1) / a;
    long long term = a;
    long long total = a;
    long long day = 1;
    while (total < goal) {
        day++;
        if (term > (goal - total) / r) break;
        term *= r;
        total += term;
    }
    return day;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    for (int i = 0; i < t; i++) {
        long long a, r, goal;
        scanf("%lld %lld %lld", &a, &r, &goal);
        printf("%lld\n", first_day(a, r, goal));
    }
    return 0;
}
