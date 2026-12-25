#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define SLOTS (1 << 22)

/* one table for all groups: (group, wage) -> how many weavers */
static long long key_wage[SLOTS];
static int key_group[SLOTS], key_count[SLOTS];

static int slot_of(int g, long long value) {
    unsigned long long h = (unsigned long long)value * 0x9E3779B97F4A7C15ULL + (unsigned long long)g * 0xC2B2AE3D27D4EB4FULL;
    h ^= h >> 31;
    h *= 0xBF58476D1CE4E5B9ULL;
    int i = (int)(h >> 42);
    while (key_group[i] && (key_group[i] != g || key_wage[i] != value)) i = (i + 1) & (SLOTS - 1);
    return i;
}

static void put(int g, long long value) {
    int i = slot_of(g, value);
    key_group[i] = g;
    key_wage[i] = value;
    key_count[i]++;
}

/* note i: a[i] earns d[i] more than b[i]. Writes one number per note, -1 for a thrown-away one. */
void gap_pairs(int n, long long k, int q, const int* as, const int* bs, const int* ds, long long* out) {
    int* group = malloc((n + 1) * sizeof(int));
    int* size = malloc((n + 1) * sizeof(int));
    int* next = calloc(n + 1, sizeof(int));
    int* tail = malloc((n + 1) * sizeof(int));
    long long* wage = calloc(n + 1, sizeof(long long));
    for (int i = 1; i <= n; i++) {
        group[i] = i;
        size[i] = 1;
        tail[i] = i;
        put(i, 0);
    }
    long long total = 0;
    for (int i = 0; i < q; i++) {
        int a = as[i], b = bs[i];
        long long d = ds[i];
        int x = group[a], y = group[b];
        if (x == y) {
            if (wage[a] - wage[b] != d) {
                out[i] = -1;
                continue;
            }
        } else {
            if (size[x] < size[y]) {
                int t = a;
                a = b;
                b = t;
                t = x;
                x = y;
                y = t;
                d = -d;
            }
            long long shift = wage[a] - d - wage[b];
            for (int w = y; w; w = next[w]) {
                long long value = wage[w] + shift;
                total += key_count[slot_of(x, value - k)];
                if (k) total += key_count[slot_of(x, value + k)];
            }
            for (int w = y; w; w = next[w]) {
                wage[w] += shift;
                group[w] = x;
                put(x, wage[w]);
            }
            next[tail[x]] = y;
            tail[x] = tail[y];
            size[x] += size[y];
        }
        out[i] = total;
    }
    free(group);
    free(size);
    free(next);
    free(tail);
    free(wage);
}

int main(void) {
    int n, q;
    long long k;
    if (scanf("%d %d %lld", &n, &q, &k) != 3) return 0;
    int* as = malloc(q * sizeof(int));
    int* bs = malloc(q * sizeof(int));
    int* ds = malloc(q * sizeof(int));
    long long* out = calloc(q, sizeof(long long));
    for (int i = 0; i < q; i++) scanf("%d %d %d", &as[i], &bs[i], &ds[i]);
    gap_pairs(n, k, q, as, bs, ds, out);
    for (int i = 0; i < q; i++) printf("%lld\n", out[i]);
    return 0;
}
