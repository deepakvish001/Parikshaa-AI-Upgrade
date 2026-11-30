#include <stdio.h>
#include <stdlib.h>

/* C has no hash set, so here is a small one: open addressing in a table of 2^19 slots
   (more than 2 * n), with 0 meaning "empty" (tickets are at least 1). */
#define SIZE (1u << 19)
static unsigned long long table[SIZE];

static unsigned slot_of(unsigned long long x) {
    x ^= x >> 33;
    x *= 0xff51afd7ed558ccdULL;
    x ^= x >> 33;
    return (unsigned)(x & (SIZE - 1));
}

/* Returns 1 if x was already in the table; otherwise adds it and returns 0. */
static int seen_before(unsigned long long x) {
    unsigned s = slot_of(x);
    while (table[s] != 0) {
        if (table[s] == x) return 1;
        s = (s + 1) & (SIZE - 1);
    }
    table[s] = x;
    return 0;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) {
        unsigned long long t;
        if (scanf("%llu", &t) != 1) return 0;
        if (seen_before(t)) {
            printf("%llu\n", t);
            return 0;
        }
    }
    printf("NONE\n");
    return 0;
}
