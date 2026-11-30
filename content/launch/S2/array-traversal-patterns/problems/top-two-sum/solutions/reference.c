#include <stdio.h>

static long long a[100000];

/* Start from boxes 0 and 1: the bigger is first, the other is second.
   A repeat of the top score is a different player, so it can be second. */
long long top_two_sum(const long long *a, int n) {
    long long first = a[0], second = a[1];
    if (a[1] > a[0]) {
        first = a[1];
        second = a[0];
    }
    for (int i = 2; i < n; i++) {
        if (a[i] > first) {
            second = first;
            first = a[i];
        } else if (a[i] > second) {
            second = a[i];
        }
    }
    return first + second;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    printf("%lld\n", top_two_sum(a, n));
    return 0;
}
