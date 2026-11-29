#include <stdio.h>

static long long a[100000];

/* cur = length of the calm stretch that ends at box i; best is checked at every step. */
int longest_calm(const long long *a, int n, long long d) {
    int best = 1;
    int cur = 1;
    for (int i = 1; i < n; i++) {
        long long gap = a[i] - a[i - 1];
        if (gap < 0) gap = -gap;
        if (gap <= d) cur++;
        else cur = 1;
        if (cur > best) best = cur;
    }
    return best;
}

int main(void) {
    int n;
    long long d;
    if (scanf("%d %lld", &n, &d) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    printf("%d\n", longest_calm(a, n, d));
    return 0;
}
