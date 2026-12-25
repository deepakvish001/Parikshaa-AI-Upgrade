#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Return the last house that gets its full number, or 0. */
long long last_painted(long long first, long long tiles) {
    long long house = first, end = 1;
    int digits = 0;
    while (end <= first) { end *= 10; digits++; }
    while (1) {
        long long here = end - house;
        long long take = tiles / digits < here ? tiles / digits : here;
        house += take;
        tiles -= take * digits;
        if (take < here) break;
        digits++;
        end *= 10;
    }
    return house > first ? house - 1 : 0;
}

int main(void) {
    long long first, tiles;
    if (scanf("%lld %lld", &first, &tiles) != 2) return 0;
    printf("%lld\n", last_painted(first, tiles));
    return 0;
}
