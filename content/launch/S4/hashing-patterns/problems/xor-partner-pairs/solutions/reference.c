#include <stdio.h>
#include <stdlib.h>

/* C has no built-in map. Sort the codes; then for each code count its partners (code ^ x)
   with 2 binary searches. Every pair is found from both ends, so halve the total; with x = 0
   a code also finds itself, so remove those n self-matches first. */
static int cmp(const void *p, const void *q) {
    int a = *(const int *)p, b = *(const int *)q;
    return (a > b) - (a < b);
}

static int lower(const int *s, int n, int v) {   /* first index with s[i] >= v */
    int lo = 0, hi = n;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (s[mid] < v) lo = mid + 1; else hi = mid;
    }
    return lo;
}

int main(void) {
    int n, x;
    if (scanf("%d %d", &n, &x) != 2) return 0;
    int *s = malloc(sizeof(int) * (size_t)n);
    for (int i = 0; i < n; i++) scanf("%d", &s[i]);
    qsort(s, (size_t)n, sizeof(int), cmp);
    long long total = 0;
    for (int i = 0; i < n; i++) {
        int need = s[i] ^ x;
        int l = lower(s, n, need);
        int r = need == 0x7fffffff ? n : lower(s, n, need + 1);
        total += r - l;
    }
    if (x == 0) total -= n;   /* each code matched itself once */
    printf("%lld\n", total / 2);
    free(s);
    return 0;
}
