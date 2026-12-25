#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long upto(long long d, long long x, long long m, long long s) {
    long long menu_days = d - d / s;
    return (menu_days + m - x) / m;
}

/* query i is queries[i][0..2] = l, r, x; write answers[i] */
void dish_days(long long m, long long s, int t, long long queries[][3], long long* answers) {
    for (int i = 0; i < t; i++) {
        answers[i] = upto(queries[i][1], queries[i][2], m, s) - upto(queries[i][0] - 1, queries[i][2], m, s);
    }
}

int main(void) {
    static long long queries[10005][3], answers[10005];
    long long m, s;
    int t;
    if (scanf("%lld %lld %d", &m, &s, &t) != 3) return 0;
    for (int i = 0; i < t; i++) scanf("%lld %lld %lld", &queries[i][0], &queries[i][1], &queries[i][2]);
    dish_days(m, s, t, queries, answers);
    for (int i = 0; i < t; i++) printf("%lld\n", answers[i]);
    return 0;
}
