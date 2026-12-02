#include <stdio.h>
#include <stdlib.h>

/* What stays is a tail a[k..n-1]. Walk from the end and remember the songs in a small open
   addressing hash table (with a random multiplier); stop at the first song already in the tail. */
#define CAP (1 << 19)
static long long key[CAP];
static int stamp[CAP];
static long long a[200005];

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    unsigned long long mul = 0x9E3779B97F4A7C15ULL ^ ((unsigned long long)(size_t)&t << 7);
    mul |= 1;
    for (int tc = 1; tc <= t; tc++) {
        int n;
        scanf("%d", &n);
        for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
        int cut = 0;
        for (int i = n - 1; i >= 0; i--) {
            unsigned long long h = ((unsigned long long)a[i] * mul) >> 45; /* 19 bits */
            int found = 0;
            while (stamp[h] == tc) { /* stamp = case number, so no clearing between cases */
                if (key[h] == a[i]) { found = 1; break; }
                h = (h + 1) & (CAP - 1);
            }
            if (found) { cut = i + 1; break; }
            stamp[h] = tc;
            key[h] = a[i];
        }
        printf("%d\n", cut);
    }
    return 0;
}
