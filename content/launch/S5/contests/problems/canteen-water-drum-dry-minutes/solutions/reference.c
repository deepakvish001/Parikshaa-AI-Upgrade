#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long when;
    int litres;
} Visit;
static int by_time(const void* x, const void* y) {
    long long a = ((const Visit*)x)->when, b = ((const Visit*)y)->when;
    return (a > b) - (a < b);
}

/* t[i] and v[i] describe visit i. Writes the dry minutes and the spilled litres. */
void drum_day(int C, long long T, int n, const long long* t, const int* v, long long* dry, long long* spilled) {
    Visit* visits = (Visit*)malloc((n + 1) * sizeof(Visit));
    for (int i = 0; i < n; i++) {
        visits[i].when = t[i];
        visits[i].litres = v[i];
    }
    qsort(visits, n, sizeof(Visit), by_time);
    long long water = C, now = 0;
    *dry = 0;
    *spilled = 0;
    for (int i = 0; i < n; i++) {
        long long gap = visits[i].when - now;
        if (gap > water) *dry += gap - water;
        water = water > gap ? water - gap : 0;
        water += visits[i].litres;
        if (water > C) {
            *spilled += water - C;
            water = C;
        }
        now = visits[i].when;
    }
    if (T - now > water) *dry += T - now - water;
    free(visits);
}

int main(void) {
    int C, n;
    long long T;
    if (scanf("%d %lld %d", &C, &T, &n) != 3) return 0;
    long long* t = (long long*)malloc((n + 1) * sizeof(long long));
    int* v = (int*)malloc((n + 1) * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%lld %d", &t[i], &v[i]);
    long long dry, spilled;
    drum_day(C, T, n, t, v, &dry, &spilled);
    printf("%lld %lld\n", dry, spilled);
    free(t);
    free(v);
    return 0;
}
