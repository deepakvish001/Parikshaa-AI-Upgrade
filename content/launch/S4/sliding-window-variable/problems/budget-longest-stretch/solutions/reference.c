#include <stdio.h>

static long long c[200000];

int main(void) {
    int n;
    long long S;
    if (scanf("%d %lld", &n, &S) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%lld", &c[i]);
    /* The window is days l..r (0-based). total can reach 2 * 10^14, so long long. */
    int best = 0, l = 0;
    long long total = 0;
    for (int r = 0; r < n; r++) {
        total += c[r];
        while (total > S) { /* over budget: the leftmost day leaves */
            total -= c[l];
            l++;
        }
        if (r - l + 1 > best) best = r - l + 1;
    }
    printf("%d\n", best);
    return 0;
}
