#include <stdio.h>

static long long dist[20000], wait_min[20000], fares[20000];

/* Base fare 30 covers the first 1500 m. Every started km after that costs 15.
   The first 5 waiting minutes are free; every later minute costs 1. */
long long fare_of(long long d, long long w) {
    long long km = 0;
    if (d > 1500) km = (d - 1500 + 999) / 1000;
    long long late = 0;
    if (w > 5) late = w - 5;
    return 30 + 15 * km + late;
}

void ride_fares(const long long *dist, const long long *wait_min, int t, long long *fares) {
    for (int i = 0; i < t; i++) fares[i] = fare_of(dist[i], wait_min[i]);
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    for (int i = 0; i < t; i++) scanf("%lld %lld", &dist[i], &wait_min[i]);
    ride_fares(dist, wait_min, t, fares);
    for (int i = 0; i < t; i++) {
        if (i > 0) putchar(' ');
        printf("%lld", fares[i]);
    }
    putchar('\n');
    return 0;
}
