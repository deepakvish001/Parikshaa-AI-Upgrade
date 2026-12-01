#include <stdio.h>
#include <stdlib.h>

/* Get off first, then board as many as fit; long long because load + want can pass int. */
int main(void) {
    int n;
    long long cap;
    if (scanf("%d %lld", &n, &cap) != 2) return 0;
    char *out = malloc((size_t)n * 12 + 16);
    size_t pos = 0;
    long long load = 0, peak = 0;
    for (int i = 0; i < n; i++) {
        long long d, u;
        if (scanf("%lld %lld", &d, &u) != 2) return 0;
        load -= d;
        long long free_seats = cap - load;
        long long board = u < free_seats ? u : free_seats;
        load += board;
        if (load > peak) peak = load;
        pos += sprintf(out + pos, "%lld%c", u - board, i + 1 < n ? ' ' : '\n');
    }
    pos += sprintf(out + pos, "%lld\n", peak);
    fwrite(out, 1, pos, stdout);
    free(out);
    return 0;
}
