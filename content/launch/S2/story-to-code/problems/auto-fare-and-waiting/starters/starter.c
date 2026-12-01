#include <stdio.h>

static long long dist[20000], wait_min[20000], fares[20000];

/* Return the fare of one ride: d metres and w waiting minutes. */
long long fare_of(long long d, long long w) {
    /* TODO: your code here */
    return 0;
}

/* Fill fares: box i gets the fare of ride i. Tip: call fare_of. */
void ride_fares(const long long *dist, const long long *wait_min, int t, long long *fares) {
    /* TODO: your code here */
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
