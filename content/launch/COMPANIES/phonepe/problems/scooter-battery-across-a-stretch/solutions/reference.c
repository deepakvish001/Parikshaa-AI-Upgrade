#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long add, low, high;
} Step;
static long long clampTo(long long x, long long low, long long high) {
    return x < low ? low : (x > high ? high : x);
}
static Step join(Step a, Step b) {
    Step r = {a.add + b.add, clampTo(a.low + b.add, b.low, b.high), clampTo(a.high + b.add, b.low, b.high)};
    return r;
}
/* events[j] = {1, i, x, 0} or {2, l, r, s}. Writes the levels and returns how many. */
int battery_levels(const long long* v, int n, long long cap, long long (*events)[4], int q, long long* levels) {
    int size = 1, made = 0;
    while (size < n) size *= 2;
    Step empty = {0, 0, cap};
    Step* tree = (Step*)malloc(2 * size * sizeof(Step));
    for (int i = 0; i < size; i++) {
        tree[size + i] = empty;
        if (i < n) tree[size + i].add = v[i];
    }
    for (int node = size - 1; node > 0; node--) tree[node] = join(tree[2 * node], tree[2 * node + 1]);
    for (int j = 0; j < q; j++) {
        long long* e = events[j];
        if (e[0] == 1) {
            int node = size + (int)e[1] - 1;
            tree[node].add = e[2];
            for (node /= 2; node > 0; node /= 2) tree[node] = join(tree[2 * node], tree[2 * node + 1]);
        } else {
            Step first = empty, last = empty;
            for (int left = size + (int)e[1] - 1, right = size + (int)e[2]; left < right; left /= 2, right /= 2) {
                if (left & 1) first = join(first, tree[left++]);
                if (right & 1) last = join(tree[--right], last);
            }
            Step all = join(first, last);
            levels[made++] = clampTo(e[3] + all.add, all.low, all.high);
        }
    }
    free(tree);
    return made;
}

int main(void) {
    int n, q;
    long long cap;
    if (scanf("%d %d %lld", &n, &q, &cap) != 3) return 0;
    long long* v = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld", &v[i]);
    long long (*events)[4] = malloc(q * sizeof *events);
    for (int j = 0; j < q; j++) {
        events[j][3] = 0;
        scanf("%lld %lld %lld", &events[j][0], &events[j][1], &events[j][2]);
        if (events[j][0] == 2) scanf("%lld", &events[j][3]);
    }
    long long* levels = (long long*)malloc(q * sizeof(long long));
    int made = battery_levels(v, n, cap, events, q, levels);
    for (int i = 0; i < made; i++) printf("%lld\n", levels[i]);
    free(v);
    free(events);
    free(levels);
    return 0;
}
