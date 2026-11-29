#include <stdio.h>

static int tickets[100000];

/* n(n + 1) / 2 minus the sum of the tickets we have, in 64-bit. */
long long find_missing(int n, const int *tickets) {
    long long expected = (long long)n * (n + 1) / 2;
    long long total = 0;
    for (int i = 0; i < n - 1; i++) total += tickets[i];
    return expected - total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n - 1; i++) scanf("%d", &tickets[i]);
    printf("%lld\n", find_missing(n, tickets));
    return 0;
}
