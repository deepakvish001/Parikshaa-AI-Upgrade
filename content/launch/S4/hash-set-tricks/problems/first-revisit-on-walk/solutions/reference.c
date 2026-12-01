#include <stdio.h>
#include <stdlib.h>

/* C has no ready-made hash set, so this version writes a small open-addressing table:
   2^19 slots (more than twice the n + 1 <= 200001 keys), keys stored as key + 1 so that
   0 can mean "empty", and linear probing on a collision. */
#define SLOTS (1 << 19)
static unsigned long long table[SLOTS];
static char s[200005];

static unsigned long long mix(unsigned long long k) {
    k ^= k >> 33;
    k *= 0xff51afd7ed558ccdULL;
    k ^= k >> 33;
    return k;
}

/* Returns 1 if key was already present, else inserts it and returns 0. */
static int seen_or_add(unsigned long long key) {
    unsigned long long stored = key + 1;
    unsigned long long h = mix(key) & (SLOTS - 1);
    while (table[h] != 0) {
        if (table[h] == stored) return 1;
        h = (h + 1) & (SLOTS - 1);
    }
    table[h] = stored;
    return 0;
}

int main(void) {
    int n;
    if (scanf("%d %200000s", &n, s) != 2) return 0;
    const long long OFF = 200000, M = 400001;
    long long x = 0, y = 0;
    seen_or_add((unsigned long long)((x + OFF) * M + (y + OFF)));
    int ans = -1;
    for (int i = 0; i < n; i++) {
        char c = s[i];
        if (c == 'U') y++;
        else if (c == 'D') y--;
        else if (c == 'L') x--;
        else x++;
        if (seen_or_add((unsigned long long)((x + OFF) * M + (y + OFF)))) {
            ans = i + 1;
            break;
        }
    }
    printf("%d\n", ans);
    return 0;
}
