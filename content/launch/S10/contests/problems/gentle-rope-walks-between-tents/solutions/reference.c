#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { int high, low; } Tent;
static int by_tent(const void* a, const void* b) {
    const Tent* x = (const Tent*)a;
    const Tent* y = (const Tent*)b;
    if (x->high != y->high) return x->high < y->high ? -1 : 1;
    return (x->low > y->low) - (x->low < y->low);
}
static int by_value(const void* a, const void* b) {
    int x = *(const int*)a, y = *(const int*)b;
    return (x > y) - (x < y);
}

/* h[0..n-1] are the tent heights. Returns the number of pairs that can be joined. */
long long count_ropes(int n, const int* h) {
    Tent* tents = (Tent*)malloc(n * sizeof(Tent));
    int* order = (int*)malloc(n * sizeof(int));
    int* tree = (int*)calloc(n + 1, sizeof(int));
    for (int i = 0; i < n; i++) {
        tents[i].high = h[i] + i;
        tents[i].low = i - h[i];
        order[i] = i - h[i];
    }
    qsort(tents, n, sizeof(Tent), by_tent);
    qsort(order, n, sizeof(int), by_value);
    long long pairs = 0;
    for (int i = 0; i < n; i++) {
        int low = tents[i].low, lo = 0, hi = n;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (order[mid] < low) lo = mid + 1;
            else hi = mid;
        }
        int r = lo + 1;
        for (int x = r; x > 0; x &= x - 1) pairs += tree[x];
        for (int x = r; x <= n; x += x & -x) tree[x]++;
    }
    free(tents);
    free(order);
    free(tree);
    return pairs;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* h = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &h[i]);
    printf("%lld\n", count_ropes(n, h));
    free(h);
    return 0;
}
