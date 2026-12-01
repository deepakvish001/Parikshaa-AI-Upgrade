#include <stdio.h>
#include <stdlib.h>

typedef struct {
    long long u, c;
} Kind;

/* The heaviest crates first. */
static int heavier_first(const void* pa, const void* pb) {
    const Kind* a = (const Kind*)pa;
    const Kind* b = (const Kind*)pb;
    if (a->u != b->u) return a->u > b->u ? -1 : 1;
    return 0;
}

static Kind kinds[100000];

int main(void) {
    int m;
    long long cap;
    if (scanf("%d %lld", &m, &cap) != 2) return 0;
    for (int i = 0; i < m; i++) scanf("%lld %lld", &kinds[i].c, &kinds[i].u);
    qsort(kinds, m, sizeof(Kind), heavier_first);
    long long left = cap, total = 0; /* total up to 10^15: long long */
    for (int i = 0; i < m && left > 0; i++) {
        long long take = kinds[i].c < left ? kinds[i].c : left;
        total += take * kinds[i].u;
        left -= take;
    }
    printf("%lld\n", total);
    return 0;
}
