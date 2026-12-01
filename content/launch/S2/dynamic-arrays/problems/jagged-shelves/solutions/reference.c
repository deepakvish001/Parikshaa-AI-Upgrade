#include <stdio.h>

static long long items[50000];
static int start[10001];

/* C has no growing list, so all shelves sit one after another in items:
   shelf s (from 1) is items[start[s - 1] .. start[s] - 1], and its size is start[s] - start[s - 1].
   Return the p-th item of shelf s, or -1 when the shelf has fewer than p items. */
long long item_at(int s, int p) {
    int size = start[s] - start[s - 1];
    if (p > size) return -1;
    return items[start[s - 1] + p - 1];
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    start[0] = 0;
    for (int i = 0; i < n; i++) {
        int k;
        scanf("%d", &k);
        for (int j = 0; j < k; j++) scanf("%lld", &items[start[i] + j]);
        start[i + 1] = start[i] + k;
    }
    int q;
    scanf("%d", &q);
    for (int j = 0; j < q; j++) {
        int s, p;
        scanf("%d %d", &s, &p);
        long long ans = item_at(s, p);
        if (ans == -1) printf("OUT\n");
        else printf("%lld\n", ans);
    }
    return 0;
}
