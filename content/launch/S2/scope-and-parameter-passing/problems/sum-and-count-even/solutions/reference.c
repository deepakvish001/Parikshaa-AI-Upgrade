#include <stdio.h>

static long long a[100000];

/* C has no references, so the function gets the addresses of the answers. */
void stats(const long long *a, int n, long long *total, int *evens) {
    *total = 0;
    *evens = 0;
    for (int i = 0; i < n; i++) {
        *total += a[i];
        if (a[i] % 2 == 0) (*evens)++;
    }
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    long long total = 0;
    int evens = 0;
    stats(a, n, &total, &evens);
    printf("%lld %d\n", total, evens);
    return 0;
}
