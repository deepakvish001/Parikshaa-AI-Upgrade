#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* flap[i * c + j] is the list of the box in row i, column j (from 0). Write c counts into bins. */
void parcels_at_bottom(int r, int c, const long long* top, char (*flap)[5], long long* bins) {
    long long* now = (long long*)malloc(sizeof(long long) * c);
    long long* below = (long long*)malloc(sizeof(long long) * c);
    memcpy(now, top, sizeof(long long) * c);
    for (int i = 0; i < r; i++) {
        memset(below, 0, sizeof(long long) * c);
        for (int j = 0; j < c; j++) {
            long long x = now[j];
            if (x == 0) continue;
            const char* ways = flap[(size_t)i * c + j];
            int len = (int)strlen(ways);
            for (int k = 0; k < len; k++) {
                int to = j;
                if (ways[k] == 'L' && j > 0) to = j - 1;
                else if (ways[k] == 'R' && j < c - 1) to = j + 1;
                below[to] += x / len + (k < x % len ? 1 : 0);
            }
        }
        long long* t = now;
        now = below;
        below = t;
    }
    memcpy(bins, now, sizeof(long long) * c);
    free(now);
    free(below);
}

int main(void) {
    int r, c;
    if (scanf("%d %d", &r, &c) != 2) return 0;
    long long* top = (long long*)malloc(sizeof(long long) * c);
    long long* bins = (long long*)malloc(sizeof(long long) * c);
    for (int j = 0; j < c; j++) scanf("%lld", &top[j]);
    char (*flap)[5] = malloc((size_t)r * c * 5);
    for (int i = 0; i < r * c; i++) scanf("%4s", flap[i]);
    parcels_at_bottom(r, c, top, flap, bins);
    for (int j = 0; j < c; j++) printf("%lld%c", bins[j], j + 1 < c ? ' ' : '\n');
    return 0;
}
