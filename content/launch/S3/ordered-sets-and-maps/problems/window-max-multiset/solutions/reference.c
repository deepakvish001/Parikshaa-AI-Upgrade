#include <stdio.h>
#include <stdlib.h>

/* C has no multiset. This reference keeps 2 monotonic deques of indexes (a tool from a later
   chapter): maxq holds indexes whose values fall from front to back, so the front is the largest
   value in the window; minq is the same for the smallest. Spreads reach 4 * 10^9: long long. */
int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int *a = malloc(sizeof(int) * (size_t)n);
    for (int i = 0; i < n; i++)
        if (scanf("%d", &a[i]) != 1) return 0;
    int *maxq = malloc(sizeof(int) * (size_t)n), *minq = malloc(sizeof(int) * (size_t)n);
    int mh = 0, mt = 0, nh = 0, nt = 0;
    char *out = malloc((size_t)(n - k + 1) * 12 + 2);
    size_t len = 0;
    for (int i = 0; i < n; i++) {
        while (mt > mh && a[maxq[mt - 1]] <= a[i]) mt--;
        maxq[mt++] = i;
        while (nt > nh && a[minq[nt - 1]] >= a[i]) nt--;
        minq[nt++] = i;
        if (maxq[mh] <= i - k) mh++;
        if (minq[nh] <= i - k) nh++;
        if (i >= k - 1) {
            long long spread = (long long)a[maxq[mh]] - a[minq[nh]];
            len += (size_t)sprintf(out + len, "%lld%c", spread, i == n - 1 ? '\n' : ' ');
        }
    }
    fwrite(out, 1, len, stdout);
    free(out);
    free(minq);
    free(maxq);
    free(a);
    return 0;
}
