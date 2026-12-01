#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long *h = malloc(sizeof(long long) * (size_t)n);   /* h[0..n-1]: column 1 is h[0] */
    for (int i = 0; i < n; i++) scanf("%lld", &h[i]);
    /* The prefix-max / suffix-max version: level[i] = min(tallest in h[0..i], tallest in h[i..n-1]). */
    long long *suf = malloc(sizeof(long long) * (size_t)n);
    suf[n - 1] = h[n - 1];
    for (int i = n - 2; i >= 0; i--) suf[i] = h[i] > suf[i + 1] ? h[i] : suf[i + 1];
    long long pre = 0, water = 0;
    for (int i = 0; i < n; i++) {
        if (h[i] > pre) pre = h[i];
        long long level = pre < suf[i] ? pre : suf[i];
        water += level - h[i];
    }
    printf("%lld\n", water);
    free(suf);
    free(h);
    return 0;
}
