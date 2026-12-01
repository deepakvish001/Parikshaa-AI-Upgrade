#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long *h = malloc(sizeof(long long) * (size_t)n);   /* h[0..n-1]: pole 1 is h[0] */
    for (int i = 0; i < n; i++) scanf("%lld", &h[i]);
    int l = 0, r = n - 1;
    long long best = 0;
    while (l < r) {
        long long low = h[l] < h[r] ? h[l] : h[r];
        long long area = (long long)(r - l) * low;
        if (area > best) best = area;
        if (h[l] < h[r]) l++;   /* the shorter pole can never do better: drop it */
        else r--;
    }
    printf("%lld\n", best);
    free(h);
    return 0;
}
