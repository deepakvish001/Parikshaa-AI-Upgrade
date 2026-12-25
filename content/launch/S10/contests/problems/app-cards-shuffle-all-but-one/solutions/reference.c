#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* t % m == r, or only t == r when m == 0; r == -1 means no night up to T. */
typedef struct { long long r, m; } State;

static State merge_states(State a, State b, long long T) {
    State none = {-1, 0};
    if (a.r < 0 || b.r < 0) return none;
    if (a.m == 0) return (b.m == 0 ? a.r == b.r : a.r % b.m == b.r) ? a : none;
    if (b.m == 0) return b.r % a.m == a.r ? b : none;
    long long g = a.m, h = b.m;
    while (h) {
        long long t = g % h;
        g = h;
        h = t;
    }
    if ((b.r - a.r) % g != 0) return none;
    long long step = b.m / g;
    long long u = a.m / g % step, v = step, x0 = 1, x1 = 0;
    while (v) {
        long long q = u / v;
        long long t = u - q * v;
        u = v;
        v = t;
        t = x0 - q * x1;
        x0 = x1;
        x1 = t;
    }
    __int128 k = (__int128)((b.r - a.r) / g % step) * (x0 % step) % step;
    if (k < 0) k += step;
    __int128 x = a.r + k * a.m;
    if (x > T) return none;
    __int128 period = (__int128)a.m * step;
    State out = {(long long)x, period <= T ? (long long)period : 0};
    return out;
}
long long first_night(int n, int k, long long T, const int* p, const int* start, const int* want) {
    int* cycle = (int*)malloc(n * sizeof(int));
    int* place = (int*)malloc(n * sizeof(int));
    int* length = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) cycle[i] = -1;
    int cycles = 0;
    for (int i = 0; i < n; i++) {
        if (cycle[i] >= 0) continue;
        int c = 0;
        for (int x = i; cycle[x] < 0; x = p[x] - 1) {
            cycle[x] = cycles;
            place[x] = c++;
        }
        length[cycles++] = c;
    }
    State* cards = (State*)malloc(k * sizeof(State));
    State* suffix = (State*)malloc((k + 1) * sizeof(State));
    for (int j = 0; j < k; j++) {
        int s = start[j] - 1, w = want[j] - 1;
        cards[j].r = -1;
        cards[j].m = 0;
        if (cycle[s] != cycle[w]) continue;
        int len = length[cycle[s]];
        long long r = (place[w] - place[s] + len) % len;
        if (r <= T) {
            cards[j].r = r;
            cards[j].m = len <= T ? len : 0;
        }
    }
    suffix[k].r = 0;
    suffix[k].m = 1;
    for (int j = k - 1; j >= 0; j--) suffix[j] = merge_states(cards[j], suffix[j + 1], T);
    State before = {0, 1};
    long long best = -1;
    for (int j = 0; j < k; j++) {
        State rest = merge_states(before, suffix[j + 1], T);
        if (rest.r >= 0 && (best < 0 || rest.r < best)) best = rest.r;
        before = merge_states(before, cards[j], T);
    }
    free(cycle);
    free(place);
    free(length);
    free(cards);
    free(suffix);
    return best;
}

int main(void) {
    int n, k;
    long long T;
    if (scanf("%d %d %lld", &n, &k, &T) != 3) return 0;
    int* p = (int*)malloc(n * sizeof(int));
    int* start = (int*)malloc(k * sizeof(int));
    int* want = (int*)malloc(k * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &p[i]);
    for (int j = 0; j < k; j++) scanf("%d %d", &start[j], &want[j]);
    printf("%lld\n", first_night(n, k, T, p, start, want));
    free(p);
    free(start);
    free(want);
    return 0;
}
