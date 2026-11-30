#include <stdio.h>

static int a[100000];
static int cnt[1000001]; /* a global array starts full of zeros */

/* Count the pairs i < j with a[i] + a[j] == target. The answer can pass 2^31 - 1. */
long long count_pairs(const int *a, int n, int target) {
    int top = 0;
    for (int i = 0; i < n; i++)
        if (a[i] > top) top = a[i];
    long long pairs = 0;
    for (int i = 0; i < n; i++) {
        int need = target - a[i];
        if (need >= 0 && need <= top) pairs += cnt[need];
        cnt[a[i]]++;
    }
    return pairs;
}

int main(void) {
    int n, target;
    if (scanf("%d %d", &n, &target) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%lld\n", count_pairs(a, n, target));
    return 0;
}
