#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long longest_night(const long long* s, int n, int k) {
    long long lo, hi = 0, big = 0;
    for (int i = 0; i < n; i++) {
        if (s[i] > big) big = s[i];
        hi += s[i];
    }
    lo = 2 * big;
    hi += big;
    while (lo < hi) {
        long long mid = (lo + hi) / 2, total = 0, top = 0;
        int used = 1;
        for (int i = 0; i < n; i++) {
            long long x = s[i];
            if (total + x + (x > top ? x : top) > mid) {
                used++;
                total = 0;
                top = 0;
            }
            total += x;
            if (x > top) top = x;
        }
        if (used <= k) hi = mid; else lo = mid + 1;
    }
    return lo;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    long long* s = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld", &s[i]);
    printf("%lld\n", longest_night(s, n, k));
    free(s);
    return 0;
}
