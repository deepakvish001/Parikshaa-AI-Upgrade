#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* For each place p, copy every code with place p hidden, sort the copies, and count runs of equal
   ones: g equal copies give g * (g - 1) / 2 pairs. Equal codes are counted L times, so subtract
   L times the pairs of fully equal codes. */
static char codes[100005][12];
static char keys[100005][12];
static int L;

static int cmp(const void *a, const void *b) { return memcmp(a, b, (size_t)L); }

static long long runs(int n) {
    qsort(keys, n, sizeof keys[0], cmp);
    long long res = 0;
    int i = 0;
    while (i < n) {
        int j = i;
        while (j < n && memcmp(keys[j], keys[i], (size_t)L) == 0) j++;
        long long g = j - i;
        res += g * (g - 1) / 2;
        i = j;
    }
    return res;
}

int main(void) {
    int n;
    if (scanf("%d %d", &n, &L) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%11s", codes[i]);
    long long total = 0;
    for (int p = 0; p < L; p++) {
        for (int i = 0; i < n; i++) {
            memcpy(keys[i], codes[i], sizeof codes[i]);
            keys[i][p] = '*';
        }
        total += runs(n);
    }
    for (int i = 0; i < n; i++) memcpy(keys[i], codes[i], sizeof codes[i]);
    long long eqpairs = runs(n);
    printf("%lld\n", total - (long long)L * eqpairs);
    return 0;
}
