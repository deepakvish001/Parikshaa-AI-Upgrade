#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define FAR_AWAY 1000000000

static int ride_length(const int* r) {
    return abs(r[0] - r[2]) + abs(r[1] - r[3]);
}

static long long* sets_of(int x, int y, int n, int rides[][7], const long long* fare) {
    int full = (1 << n) - 1;
    long long* value = (long long*)calloc(full + 1, sizeof(long long));
    int* fin = (int*)malloc((size_t)(full + 1) * n * sizeof(int));
    for (int i = 0; i < (full + 1) * n; i++) fin[i] = FAR_AWAY;
    for (int i = 0; i < n; i++) {
        int arrive = abs(x - rides[i][0]) + abs(y - rides[i][1]);
        if (arrive <= rides[i][5])
            fin[(1 << i) * n + i] = (arrive > rides[i][4] ? arrive : rides[i][4]) + ride_length(rides[i]);
    }
    for (int mask = 1; mask <= full; mask++)
        for (int i = 0; i < n; i++) {
            int time = fin[mask * n + i];
            if (time == FAR_AWAY) continue;
            value[mask] = fare[mask];
            for (int j = 0; j < n; j++) {
                if (mask >> j & 1) continue;
                int arrive = time + abs(rides[i][2] - rides[j][0]) + abs(rides[i][3] - rides[j][1]);
                if (arrive > rides[j][5]) continue;
                int done = (arrive > rides[j][4] ? arrive : rides[j][4]) + ride_length(rides[j]);
                int to = (mask | 1 << j) * n + j;
                if (done < fin[to]) fin[to] = done;
            }
        }
    free(fin);
    return value;
}

/* cabs = {x1, y1, x2, y2}; rides[i] = {px, py, dx, dy, E, L, f}. */
long long two_cab_fare(const int* cabs, int n, int rides[][7]) {
    int full = (1 << n) - 1;
    long long* fare = (long long*)calloc(full + 1, sizeof(long long));
    for (int mask = 1; mask <= full; mask++) fare[mask] = fare[mask & (mask - 1)] + rides[__builtin_ctz(mask)][6];
    long long* one = sets_of(cabs[0], cabs[1], n, rides, fare);
    long long* two = sets_of(cabs[2], cabs[3], n, rides, fare);
    for (int bit = 0; bit < n; bit++)
        for (int mask = 0; mask <= full; mask++)
            if ((mask >> bit & 1) && two[mask ^ (1 << bit)] > two[mask]) two[mask] = two[mask ^ (1 << bit)];
    long long best = 0;
    for (int mask = 0; mask <= full; mask++)
        if (one[mask] + two[full ^ mask] > best) best = one[mask] + two[full ^ mask];
    free(fare);
    free(one);
    free(two);
    return best;
}

int main(void) {
    int n, cabs[4], rides[14][7];
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < 4; i++) scanf("%d", &cabs[i]);
    for (int i = 0; i < n; i++)
        for (int j = 0; j < 7; j++) scanf("%d", &rides[i][j]);
    printf("%lld\n", two_cab_fare(cabs, n, rides));
    return 0;
}
