#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the side of the tile and writes the number of tiles. */
long long fewest_tiles(long long a, long long b, long long m, long long* tiles) {
    long long g = a, rest = b;
    while (rest != 0) {
        long long next = g % rest;
        g = rest;
        rest = next;
    }
    long long side = 1;
    for (long long d = 1; d * d <= g; d++) {
        if (g % d != 0) continue;
        if (d <= m && d > side) side = d;
        if (g / d <= m && g / d > side) side = g / d;
    }
    *tiles = (int)((unsigned)(a / side) * (unsigned)(b / side));
    return side;
}

int main(void) {
    long long a, b, m, tiles;
    if (scanf("%lld %lld %lld", &a, &b, &m) != 3) return 0;
    long long side = fewest_tiles(a, b, m, &tiles);
    printf("%lld %lld\n", side, tiles);
    return 0;
}
