#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Open-addressing hash table: mask -> how many prefixes had it. At most n + 1 masks are stored. */
static int *keys, *vals;
static unsigned cap;

static unsigned slot(int key) {
    unsigned h = ((unsigned)key * 2654435761u) & (cap - 1);
    while (keys[h] != -1 && keys[h] != key) h = (h + 1) & (cap - 1);
    return h;
}

static int count_of(int key) {
    unsigned h = slot(key);
    return keys[h] == key ? vals[h] : 0;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    char *s = malloc((size_t)n + 1);
    scanf("%s", s);
    cap = 1;
    while (cap < 2u * (unsigned)(n + 1)) cap <<= 1;
    keys = malloc(sizeof(int) * cap);
    vals = malloc(sizeof(int) * cap);
    memset(keys, -1, sizeof(int) * cap);
    unsigned h0 = slot(0);
    keys[h0] = 0;
    vals[h0] = 1;   /* the empty prefix */
    int mask = 0;
    long long total = 0;
    for (int i = 0; i < n; i++) {
        mask ^= 1 << (s[i] - 'a');
        total += count_of(mask);
        for (int b = 0; b < 26; b++) total += count_of(mask ^ (1 << b));
        unsigned h = slot(mask);
        if (keys[h] != mask) { keys[h] = mask; vals[h] = 0; }
        vals[h]++;
    }
    printf("%lld\n", total);
    free(s);
    free(keys);
    free(vals);
    return 0;
}
