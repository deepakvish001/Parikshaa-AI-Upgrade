#include <stdio.h>
#include <stdlib.h>

/* C has no hash map: list every pair with its sum, sort by sum, and look at each group of equal
   sums. Inside a group, take its first pair e. If another pair in the group shares no index with
   e, that is an answer. If every other pair touches e, the group has no answer at all (the
   editorial proves it), so 1 pass per group is enough. O(n^2 log n). */
typedef struct {
    long long s;
    int i, j;
} Pair;

static int cmp_pair(const void *pa, const void *pb) {
    const Pair *a = pa, *b = pb;
    return (a->s > b->s) - (a->s < b->s);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long *a = malloc(sizeof(long long) * (size_t)n);
    for (int i = 0; i < n; i++)
        if (scanf("%lld", &a[i]) != 1) return 0;
    size_t m = (size_t)n * (size_t)(n > 0 ? n - 1 : 0) / 2, c = 0;
    Pair *p = malloc(sizeof(Pair) * (m + 1));
    for (int j = 0; j < n; j++)
        for (int i = 0; i < j; i++) {
            p[c].s = a[i] + a[j];
            p[c].i = i;
            p[c].j = j;
            c++;
        }
    qsort(p, m, sizeof(Pair), cmp_pair);
    for (size_t g = 0; g < m;) {
        size_t h = g;
        while (h < m && p[h].s == p[g].s) h++;
        for (size_t t = g + 1; t < h; t++) {
            if (p[t].i != p[g].i && p[t].i != p[g].j && p[t].j != p[g].i && p[t].j != p[g].j) {
                printf("YES\n%d %d %d %d\n", p[g].i + 1, p[g].j + 1, p[t].i + 1, p[t].j + 1);
                return 0;
            }
        }
        g = h;
    }
    printf("NO\n");
    free(a);
    free(p);
    return 0;
}
