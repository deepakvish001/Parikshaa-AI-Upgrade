#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { long long key, count; int first, used; } Slot;

#define CAP (1 << 19)
static Slot table[2][CAP];

static Slot* probe(int side, long long key) {
    unsigned long long h = (unsigned long long)key * 0x9E3779B97F4A7C15ULL;
    unsigned int i = (unsigned int)(h >> 45);
    while (table[side][i].used && table[side][i].key != key) i = (i + 1) & (CAP - 1);
    return &table[side][i];
}

/* Returns the number of special shifts and writes the longest length. */
long long fair_shifts(int n, long long d, const long long* a, int* longest) {
    Slot* zero = probe(0, 0);
    zero->used = 1;
    zero->key = 0;
    zero->count = 1;
    zero->first = 0;
    long long total = 0, found = 0;
    *longest = 0;
    for (int r = 1; r <= n; r++) {
        total += r % 2 == 1 ? a[r - 1] : -a[r - 1];
        for (int parity = 0; parity < 2; parity++) {
            Slot* hit = probe(parity, parity == 0 ? total - d : total + d);
            if (hit->used) {
                found += hit->count;
                if (r - hit->first > *longest) *longest = r - hit->first;
            }
        }
        Slot* slot = probe(r % 2, total);
        if (!slot->used) {
            slot->used = 1;
            slot->key = total;
            slot->first = r;
        }
        slot->count++;
    }
    return found;
}

int main(void) {
    int n;
    long long d;
    if (scanf("%d %lld", &n, &d) != 2) return 0;
    long long* a = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    int longest;
    long long found = fair_shifts(n, d, a, &longest);
    printf("%lld %d\n", found, longest);
    return 0;
}
