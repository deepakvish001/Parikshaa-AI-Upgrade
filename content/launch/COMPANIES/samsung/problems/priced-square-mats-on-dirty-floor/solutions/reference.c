#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define SLOTS (1 << 22)
static long long keys[SLOTS], vals[SLOTS];
static int n;
static char g[10][12];
static long long p[3];
static const long long FAR = 1000000000000LL;

static long long go(int pos, long long depth) {
    if (pos == n * n) return 0;
    long long key = depth * 64 + pos + 1;
    unsigned long long h = (unsigned long long)key * 11400714819323198485ULL;
    int at = (int)(h >> 42);
    while (keys[at]) {
        if (keys[at] == key) return vals[at];
        at = (at + 1) & (SLOTS - 1);
    }
    int r = pos / n, c = pos % n;
    long long best = FAR;
    if ((depth >> (2 * c)) & 3) {
        best = go(pos + 1, depth - (1LL << (2 * c)));
    } else {
        if (g[r][c] != 'x') best = go(pos + 1, depth);
        for (int k = 1; k <= 3; k++) {
            int e = c + k - 1;
            if (r + k > n || e >= n || ((depth >> (2 * e)) & 3)) break;
            int pillar = 0;
            for (int i = r; i < r + k; i++)
                for (int j = c; j <= e; j++)
                    if (g[i][j] == '#') pillar = 1;
            if (pillar) break;
            if (!p[k - 1]) continue;
            long long add = (long long)(k - 1) << (2 * c);
            for (int j = c + 1; j <= e; j++) add += (long long)k << (2 * j);
            long long t = p[k - 1] + go(pos + 1, depth + add);
            if (t < best) best = t;
        }
    }
    at = (int)(h >> 42);
    while (keys[at]) at = (at + 1) & (SLOTS - 1);
    keys[at] = key;
    vals[at] = best;
    return best;
}

long long cheapest_mats(int size, char floor[10][12], const long long* price) {
    n = size;
    for (int i = 0; i < n; i++)
        for (int j = 0; j < n; j++) g[i][j] = floor[i][j];
    for (int k = 0; k < 3; k++) p[k] = price[k];
    long long answer = go(0, 0);
    return answer >= FAR ? -1 : answer;
}

int main(void) {
    int size;
    long long price[3];
    char floor[10][12];
    if (scanf("%d %lld %lld %lld", &size, &price[0], &price[1], &price[2]) != 4) return 0;
    for (int i = 0; i < size; i++) scanf("%11s", floor[i]);
    printf("%lld\n", cheapest_mats(size, floor, price));
    return 0;
}
