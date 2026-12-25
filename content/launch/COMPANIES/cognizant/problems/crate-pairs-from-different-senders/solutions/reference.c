#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { int group; int rest; } Item;

static int by_group_rest(const void* a, const void* b) {
    const Item* x = (const Item*)a;
    const Item* y = (const Item*)b;
    if (x->group != y->group) return x->group < y->group ? -1 : 1;
    if (x->rest != y->rest) return x->rest < y->rest ? -1 : 1;
    return 0;
}

/* first position in [0, end) that is not smaller than the key (or larger than it, when after is 1) */
static int bound(const Item* a, int end, Item key, int after) {
    int lo = 0, hi = end;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (by_group_rest(&a[mid], &key) < after) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}

/* pairs inside one group whose remainders add up to a multiple of k */
static long long pairs_in_groups(Item* a, int n, int k) {
    qsort(a, n, sizeof(Item), by_group_rest);
    long long total = 0;
    for (int i = 0; i < n; i++) {
        Item key = {a[i].group, (k - a[i].rest) % k};
        total += bound(a, i, key, 1) - bound(a, i, key, 0);
    }
    return total;
}
/* Returns the number of pairs i < j with s[i] != s[j] and w[i] + w[j] a multiple of k. */
long long crate_pairs(int n, int k, const int* w, const int* s) {
    Item* a = (Item*)malloc(n * sizeof(Item));
    for (int i = 0; i < n; i++) a[i] = (Item){0, w[i] % k};
    long long everyone = pairs_in_groups(a, n, k);
    for (int i = 0; i < n; i++) a[i] = (Item){s[i], w[i] % k};
    long long own = pairs_in_groups(a, n, k);
    free(a);
    return everyone - own;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* w = (int*)malloc(n * sizeof(int));
    int* s = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &w[i]);
    for (int i = 0; i < n; i++) scanf("%d", &s[i]);
    printf("%lld\n", crate_pairs(n, k, w, s));
    free(w);
    free(s);
    return 0;
}
