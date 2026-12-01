#include <stdio.h>
#include <stdlib.h>

/* The glasses wait in a queue in an array: glasses[head..tail-1] are still on the tray,
   the oldest at index head. A glass made at minute g is hot at minute t when t - g <= h. */
static long long *glasses;
static int head = 0, tail = 0;
static long long h = 0;

void glass_ready(long long t) {
    glasses[tail++] = t;
}

long long serve_customer(long long t) {
    /* Throw away cold glasses from the front; each glass is thrown away at most once. */
    while (head < tail && t - glasses[head] > h) head++;
    if (head == tail) return -1; /* no hot glass on the tray */
    return glasses[head++];      /* the oldest glass that is still hot */
}

int main(void) {
    int n;
    if (scanf("%d %lld", &n, &h) != 2) return 0;
    glasses = malloc(sizeof(long long) * (n + 1));
    for (int i = 0; i < n; i++) {
        char kind[4];
        long long t;
        scanf("%3s %lld", kind, &t);
        if (kind[0] == 'G') glass_ready(t);
        else printf("%lld\n", serve_customer(t));
    }
    return 0;
}
