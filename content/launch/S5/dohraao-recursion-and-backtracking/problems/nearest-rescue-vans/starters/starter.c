#include <stdio.h>
#include <stdlib.h>

/* Store in *van the number of the k-th nearest van, and in *total the total distance of the k nearest vans.
   Nearer comes first; on equal distance the smaller van number comes first.
   Distances reach 2 * 10^9 and the total reaches 2 * 10^14: use long long. */
void call_vans(const long long *p, int n, long long x, int k, int *van, long long *total) {
    /* TODO: your code here */
    *van = 0;
    *total = 0;
}

int main(void) {
    /* read the input, solve, print */
    int n, k;
    long long x;
    if (scanf("%d %d %lld", &n, &k, &x) != 3) return 0;
    long long *p = malloc(sizeof(long long) * n);
    for (int i = 0; i < n; i++) scanf("%lld", &p[i]);
    int van;
    long long total;
    call_vans(p, n, x, k, &van, &total);
    printf("%d %lld\n", van, total);
    free(p);
    return 0;
}
