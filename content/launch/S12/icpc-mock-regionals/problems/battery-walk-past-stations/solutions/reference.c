#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define INF 1000000000000000000LL
typedef struct {
    long long total, cap, need;
} Block;

static void join(Block* t, int node) {
    Block L = t[2 * node], R = t[2 * node + 1];
    t[node].total = L.total + R.total;
    t[node].cap = L.cap + R.total < R.cap ? L.cap + R.total : R.cap;
    t[node].need = L.cap >= R.need ? (L.need > R.need - L.total ? L.need : R.need - L.total) : INF;
}
/* events holds kind, first, second, x. Writes the answers of kind 2 and returns their count. */
int walk_stations(int n, const long long* a, long long C, int q, const long long* events, long long* answers) {
    int size = 1, count = 0;
    while (size < n) size *= 2;
    Block* t = (Block*)malloc(2 * (size_t)size * sizeof(Block));
    for (int i = 0; i < 2 * size; i++) {
        t[i].total = 0;
        t[i].cap = INF;
        t[i].need = 0;
    }
    for (int i = 0; i < n; i++) {
        t[size + i].total = a[i];
        t[size + i].cap = C;
        t[size + i].need = a[i] < 0 ? -a[i] : 0;
    }
    for (int node = size - 1; node > 0; node--) join(t, node);
    for (int j = 0; j < q; j++) {
        const long long* e = events + 4 * j;
        if (e[0] == 1) {
            int node = size + (int)e[1] - 1;
            t[node].total = e[2];
            t[node].need = e[2] < 0 ? -e[2] : 0;
            for (node /= 2; node > 0; node /= 2) join(t, node);
            continue;
        }
        int first[64], last[64], f = 0, g = 0;
        for (int lo = size + (int)e[1] - 1, hi = size + (int)e[2]; lo < hi; lo /= 2, hi /= 2) {
            if (lo & 1) first[f++] = lo++;
            if (hi & 1) last[g++] = --hi;
        }
        while (g > 0) first[f++] = last[--g];
        long long x = e[3];
        for (int k = 0; k < f; k++) {
            int node = first[k];
            if (x >= t[node].need) {
                x = x + t[node].total < t[node].cap ? x + t[node].total : t[node].cap;
                continue;
            }
            while (node < size) {
                node *= 2;
                if (x >= t[node].need) {
                    x = x + t[node].total < t[node].cap ? x + t[node].total : t[node].cap;
                    node++;
                }
            }
            x = -(node - size + 1);
            break;
        }
        answers[count++] = x;
    }
    free(t);
    return count;
}

int main(void) {
    int n, q;
    long long C;
    if (scanf("%d %d %lld", &n, &q, &C) != 3) return 0;
    long long* a = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    long long* events = (long long*)calloc(4 * (size_t)q, sizeof(long long));
    for (int j = 0; j < q; j++) {
        long long* e = events + 4 * j;
        scanf("%lld %lld %lld", &e[0], &e[1], &e[2]);
        if (e[0] == 2) scanf("%lld", &e[3]);
    }
    long long* answers = (long long*)malloc(q * sizeof(long long));
    int count = walk_stations(n, a, C, q, events, answers);
    for (int i = 0; i < count; i++) printf("%lld\n", answers[i]);
    return 0;
}
