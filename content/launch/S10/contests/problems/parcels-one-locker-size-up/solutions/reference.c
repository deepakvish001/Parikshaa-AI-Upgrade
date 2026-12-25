#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long max_stored(int k, const long long* parcels, const long long* lockers) {
    long long stored = 0, waiting = 0;
    for (int i = 0; i < k; i++) {
        long long old = waiting < lockers[i] ? waiting : lockers[i];
        long long room = lockers[i] - old;
        long long own = parcels[i] < room ? parcels[i] : room;
        stored += old + own;
        waiting = parcels[i] - own;
    }
    return stored;
}

int main(void) {
    int k;
    if (scanf("%d", &k) != 1) return 0;
    long long* parcels = (long long*)malloc(k * sizeof(long long));
    long long* lockers = (long long*)malloc(k * sizeof(long long));
    for (int i = 0; i < k; i++) scanf("%lld", &parcels[i]);
    for (int i = 0; i < k; i++) scanf("%lld", &lockers[i]);
    printf("%lld\n", max_stored(k, parcels, lockers));
    free(parcels);
    free(lockers);
    return 0;
}
