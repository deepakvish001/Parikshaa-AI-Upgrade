#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define SLOTS (1 << 19)
typedef struct { long long key[SLOTS]; int count[SLOTS]; } Map;
static Map maps[2];

static int slot_of(const Map* m, long long key) {
    unsigned long long x = (unsigned long long)key * 0x9E3779B97F4A7C15ULL;
    int at = (int)(x >> 45);
    while (m->count[at] != 0 && m->key[at] != key) at = (at + 1) & (SLOTS - 1);
    return at;
}

static void add(Map* m, long long key) {
    int at = slot_of(m, key);
    m->key[at] = key;
    m->count[at]++;
}

static int how_many(const Map* m, long long key) {
    return m->count[slot_of(m, key)];
}

long long count_stretches(int n, const int* a, long long target) {
    add(&maps[0], 0);
    long long q = 0, total = 0;
    for (int r = 1; r <= n; r++) {
        q = a[r - 1] - q;
        total += how_many(&maps[r % 2], q - target);
        total += how_many(&maps[1 - r % 2], target - q);
        add(&maps[r % 2], q);
    }
    return total;
}

int main(void) {
    static int a[100005];
    int n;
    long long target;
    if (scanf("%d %lld", &n, &target) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%lld\n", count_stretches(n, a, target));
    return 0;
}
