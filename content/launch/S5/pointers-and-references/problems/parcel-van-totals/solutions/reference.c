#include <stdio.h>
#include <stdlib.h>

/* Walk one train from its first van until 0 (null): count the vans and add their loads.
   The total can reach 3 * 10^13, far above 2^31 - 1, so it is a long long. */
int train_totals(int head, const long long *w, const int *nxt, long long *total) {
    int count = 0;
    *total = 0;
    int cur = head;
    while (cur != 0) {
        count++;
        *total += w[cur];
        cur = nxt[cur];
    }
    return count;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    /* Index 0 is the null van; real vans are 1..n. */
    long long *w = calloc(n + 1, sizeof(long long));
    int *nxt = calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%lld", &w[i]);
    for (int i = 1; i <= n; i++) scanf("%d", &nxt[i]);
    for (int q = 0; q < k; q++) {
        int h;
        long long total;
        scanf("%d", &h);
        int count = train_totals(h, w, nxt, &total);
        printf("%d %lld\n", count, total);
    }
    free(w);
    free(nxt);
    return 0;
}
