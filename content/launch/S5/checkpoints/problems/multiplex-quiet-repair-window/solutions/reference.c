#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { int s, e; } Show;

static int by_start(const void* a, const void* b) {
    const Show* x = a;
    const Show* y = b;
    return (x->s > y->s) - (x->s < y->s);
}

/* Return the longest free stretch. */
long long longest_quiet(long long T, long long c, int n, Show* shows) {
    qsort(shows, n, sizeof(Show), by_start);
    long long reach = 0, best = 0;
    for (int i = 0; i < n; i++) {
        if (shows[i].s - reach > best) best = shows[i].s - reach;
        if (shows[i].e + c > reach) reach = shows[i].e + c;
    }
    return T - reach > best ? T - reach : best;
}

int main(void) {
    int n;
    long long T, c;
    if (scanf("%d %lld %lld", &n, &T, &c) != 3) return 0;
    Show* shows = (Show*)malloc(n * sizeof(Show));
    for (int i = 0; i < n; i++) scanf("%d %d", &shows[i].s, &shows[i].e);
    printf("%lld\n", longest_quiet(T, c, n, shows));
    free(shows);
    return 0;
}
