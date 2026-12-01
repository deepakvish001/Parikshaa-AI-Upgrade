#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    long long S;
    if (scanf("%d %lld", &n, &S) != 2) return 0;
    long long *a = malloc(sizeof(long long) * (size_t)n);
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    int best = -1;      /* length of the longest block with total exactly S; -1 = none yet */
    int l = 0;          /* the window is a[l..r] */
    long long s = 0;    /* s = a[l] + ... + a[r] */
    for (int r = 0; r < n; r++) {
        s += a[r];
        while (s > S) { /* drop days from the left only while the total is over S */
            s -= a[l];
            l++;
        }
        if (s == S && l <= r && r - l + 1 > best) best = r - l + 1;
    }
    printf("%d\n", best);
    free(a);
    return 0;
}
