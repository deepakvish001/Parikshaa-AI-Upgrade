#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define SLOTS (1 << 20)
static long long keys[SLOTS];
static int counts[SLOTS];

static long long pack(long long a, long long b, long long c) {
    const long long off = 1 << 19;
    return ((a + off) << 40) | ((b + off) << 20) | (c + off);
}

static int slot(long long key) {
    unsigned long long h = (unsigned long long)key * 11400714819323198485ULL;
    int i = (int)(h >> 44);
    while (counts[i] != 0 && keys[i] != key) i = (i + 1) & (SLOTS - 1);
    return i;
}

static void add(long long key) {
    int i = slot(key);
    keys[i] = key;
    counts[i]++;
}
/* Returns the number of pieces of s that can be changed into t. */
long long count_matching(const char* s, const char* t) {
    int want[3] = {0, 0, 0}, now[3] = {0, 0, 0};
    for (int i = 0; t[i]; i++) want[t[i] - 'a'] += i % 2 == 0 ? 1 : -1;
    add(pack(want[0], want[1], want[2]));
    long long total = 0;
    for (int i = 0; s[i]; i++) {
        now[s[i] - 'a'] += i % 2 == 0 ? 1 : -1;
        total += counts[slot(pack(now[0], now[1], now[2]))];
        int side = i % 2 == 0 ? -1 : 1;
        add(pack(now[0] + side * want[0], now[1] + side * want[1], now[2] + side * want[2]));
    }
    return total;
}

int main(void) {
    static char s[200005], t[200005];
    if (scanf("%200000s %200000s", s, t) != 2) return 0;
    printf("%lld\n", count_matching(s, t));
    return 0;
}
