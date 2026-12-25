#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int size, top[600000], add[600000], last[100005], previous[100005];

static void pull(int node) {
    for (node >>= 1; node > 0; node >>= 1) {
        int left = top[2 * node], right = top[2 * node + 1];
        top[node] = (left > right ? left : right) + add[node];
    }
}

static void range_add(int lo, int hi, int delta) {
    int l = lo + size, r = hi + size;
    int first = l, final = r - 1;
    for (; l < r; l >>= 1, r >>= 1) {
        if (l & 1) { top[l] += delta; add[l] += delta; l++; }
        if (r & 1) { --r; top[r] += delta; add[r] += delta; }
    }
    pull(first);
    pull(final);
}

int max_pairs(int n, const int* a) {
    size = 1;
    while (size < n) size *= 2;
    for (int i = 0; i < 2 * size; i++) top[i] = -1000000000;
    int best = 0;
    for (int i = 1; i <= n; i++) {
        top[size + i - 1] = best;
        pull(size + i - 1);
        int shop = a[i - 1];
        int p1 = last[shop], p2 = p1 == 0 ? 0 : previous[p1], p3 = p2 == 0 ? 0 : previous[p2];
        if (p1 > 0) range_add(p2, p1, 1);
        if (p2 > 0) range_add(p3, p2, -1);
        previous[i] = p1;
        last[shop] = i;
        best = top[1];
    }
    return best;
}

int main(void) {
    static int a[100005];
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) if (scanf("%d", &a[i]) != 1) return 0;
    printf("%d\n", max_pairs(n, a));
    return 0;
}
