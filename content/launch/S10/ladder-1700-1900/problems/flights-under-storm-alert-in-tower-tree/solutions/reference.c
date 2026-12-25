#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define BASE 32768
static long long total_of[2 * BASE], seen_of[2 * BASE];
static int cover_of[2 * BASE];

static void pull(int x) {
    if (cover_of[x]) seen_of[x] = total_of[x];
    else if (x < BASE) seen_of[x] = seen_of[2 * x] + seen_of[2 * x + 1];
    else seen_of[x] = 0;
}

static void add_range(int low, int high, int step) {
    int a = low + BASE, b = high + BASE, left = a, right = b - 1;
    for (; a < b; a >>= 1, b >>= 1) {
        if (a & 1) { cover_of[a] += step; pull(a); a++; }
        if (b & 1) { --b; cover_of[b] += step; pull(b); }
    }
    for (left >>= 1; left; left >>= 1) pull(left);
    for (right >>= 1; right; right >>= 1) pull(right);
}
/* Event i is (kind[i], v[i], x[i]). Write the total after each event to out. */
void alerted_flights(int n, const int* boss, const long long* flights, int q, const int* kind, const int* v, const int* x, long long* out) {
    int* size = calloc(n + 1, sizeof(int));
    int* start = calloc(n + 1, sizeof(int));
    int* room = calloc(n + 1, sizeof(int));
    int* on = calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) size[i] = 1;
    for (int i = n; i > 1; i--) size[boss[i]] += size[i];
    room[1] = 1;
    for (int i = 2; i <= n; i++) {
        int p = boss[i];
        start[i] = room[p];
        room[p] += size[i];
        room[i] = start[i] + 1;
    }
    for (int i = 1; i <= n; i++) total_of[BASE + start[i]] = flights[i - 1];
    for (int i = BASE - 1; i > 0; i--) total_of[i] = total_of[2 * i] + total_of[2 * i + 1];
    for (int k = 0; k < q; k++) {
        int w = v[k];
        if (kind[k] == 1) {
            on[w] ^= 1;
            add_range(start[w], start[w] + size[w], on[w] ? 1 : -1);
        } else {
            int leaf = BASE + start[w];
            long long delta = x[k] - total_of[leaf];
            for (int y = leaf; y; y >>= 1) total_of[y] += delta;
            for (int y = leaf; y; y >>= 1) pull(y);
        }
        out[k] = seen_of[1];
    }
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* boss = calloc(n + 1, sizeof(int));
    for (int i = 2; i <= n; i++) scanf("%d", &boss[i]);
    long long* flights = malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld", &flights[i]);
    int* kind = malloc(q * sizeof(int));
    int* v = malloc(q * sizeof(int));
    int* x = calloc(q, sizeof(int));
    for (int i = 0; i < q; i++) {
        scanf("%d %d", &kind[i], &v[i]);
        if (kind[i] == 2) scanf("%d", &x[i]);
    }
    long long* out = malloc(q * sizeof(long long));
    alerted_flights(n, boss, flights, q, kind, v, x, out);
    for (int i = 0; i < q; i++) printf("%lld\n", out[i]);
    return 0;
}
