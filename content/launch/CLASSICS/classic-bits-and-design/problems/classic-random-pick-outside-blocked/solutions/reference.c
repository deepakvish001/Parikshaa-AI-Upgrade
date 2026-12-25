#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* a, const void* b) {
    int x = *(const int*)a, y = *(const int*)b;
    return (x > y) - (x < y);
}
/* first index of a[0..m) that holds a value >= x */
static int lower(const int* a, int m, int x) {
    int lo = 0, hi = m;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (a[mid] < x) lo = mid + 1; else hi = mid;
    }
    return lo;
}

/* blocked has m resting numbers (you may reorder it); write the q draws into out. */
void pick_free(int n, int* blocked, int m, const int* rs, int q, int* out) {
    int k = n - m;
    qsort(blocked, m, sizeof(int), by_value);
    int* stand_in = (int*)malloc((m + 1) * sizeof(int));
    int up = k;
    int at = lower(blocked, m, k);
    for (int i = 0; i < m && blocked[i] < k; i++) {
        while (at < m && blocked[at] == up) { at++; up++; }
        stand_in[i] = up++;
    }
    for (int j = 0; j < q; j++) {
        int i = lower(blocked, m, rs[j]);
        out[j] = (i < m && blocked[i] == rs[j]) ? stand_in[i] : rs[j];
    }
    free(stand_in);
}

int main(void) {
    static int blocked[100001], rs[100000], out[100000];
    int n, m, q;
    if (scanf("%d %d %d", &n, &m, &q) != 3) return 0;
    for (int i = 0; i < m; i++) scanf("%d", &blocked[i]);
    for (int i = 0; i < q; i++) scanf("%d", &rs[i]);
    pick_free(n, blocked, m, rs, q, out);
    for (int i = 0; i < q; i++) printf("%d ", out[i]);
    printf("\n");
    return 0;
}
