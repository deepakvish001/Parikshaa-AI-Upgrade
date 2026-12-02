#include <stdio.h>

static long long p[200000];

int main(void) {
    int n;
    long long b;
    if (scanf("%d %lld", &n, &b) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%lld", &p[i]);
    int l = 0, best = 0;
    long long total = 0;
    for (int r = 0; r < n; r++) {
        if (r > 0 && p[r] < p[r - 1]) { /* the price drops: start again at r */
            l = r;
            total = 0;
        }
        total += p[r];
        while (total > b) {
            total -= p[l];
            l++;
        }
        if (r - l + 1 > best) best = r - l + 1;
    }
    printf("%d\n", best);
    return 0;
}
