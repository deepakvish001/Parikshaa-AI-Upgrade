#include <math.h>
#include <stdio.h>
#include <stdlib.h>

/* The largest r with r * r <= n: a double guess, then exact fixes in long long. */
long long square_sizes(long long n) {
    long long r = (long long)sqrt((double)n);
    while (r * r > n) r--;
    while ((r + 1) * (r + 1) <= n) r++;
    return r;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    char *out = malloc((size_t)t * 12 + 1);
    size_t len = 0;
    for (int i = 0; i < t; i++) {
        long long n;
        scanf("%lld", &n);
        len += (size_t)sprintf(out + len, "%lld\n", square_sizes(n));
    }
    fwrite(out, 1, len, stdout);
    free(out);
    return 0;
}
