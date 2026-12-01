#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Open-addressing hash table: mask -> first index. At most n + 1 different masks are stored. */
static int *keys, *vals;
static unsigned cap;

static int *slot(int key) {
    unsigned h = ((unsigned)key * 2654435761u) & (cap - 1);
    while (keys[h] != -1 && keys[h] != key) h = (h + 1) & (cap - 1);
    return &keys[h];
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
    int *k0 = slot(0);
    *k0 = 0;
    vals[k0 - keys] = -1;   /* the empty prefix */
    int mask = 0, best = 0;
    for (int i = 0; i < n; i++) {
        mask ^= 1 << (s[i] - 'a');
        int *k = slot(mask);
        if (*k == mask) {
            int start = vals[k - keys];
            if (i - start > best) best = i - start;
        } else {
            *k = mask;
            vals[k - keys] = i;
        }
    }
    printf("%d\n", best);
    free(s);
    free(keys);
    free(vals);
    return 0;
}
