#include <stdio.h>
#include <stdlib.h>

/* Open addressing hash map: packed (ca - cb, cb - cc) of a prefix -> how many prefixes had it. */
#define CAP (1 << 19)
static long long keys[CAP];
static int vals[CAP];
static char used[CAP];

static unsigned slot_of(long long k) {
    unsigned long long h = (unsigned long long)k * 11400714819323198485ULL;
    return (unsigned)(h >> 45) & (CAP - 1);
}

/* Returns the slot of key k, claiming an empty one (with count 0) if k is new. */
static unsigned slot_for(long long k) {
    unsigned s = slot_of(k);
    while (used[s] && keys[s] != k) s = (s + 1) & (CAP - 1);
    if (!used[s]) {
        used[s] = 1;
        keys[s] = k;
        vals[s] = 0;
    }
    return s;
}

static char s[200005];

int main(void) {
    int n;
    if (scanf("%d %200000s", &n, s) != 2) return 0;
    long long W = 2LL * n + 1;
    vals[slot_for(0)] = 1;
    long long ca = 0, cb = 0, cc = 0, ans = 0;
    for (int i = 0; i < n; i++) {
        if (s[i] == 'a') ca++;
        else if (s[i] == 'b') cb++;
        else cc++;
        unsigned at = slot_for((ca - cb) * W + (cb - cc));
        ans += vals[at];
        vals[at]++;
    }
    printf("%lld\n", ans);
    return 0;
}
