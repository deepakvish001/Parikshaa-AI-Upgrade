#include <stdio.h>
#include <stdlib.h>

/* Sort, then a new shelf starts at the first jar with a[i] - start > d. */
static int cmp(const void *x, const void *y) {
    long long a = *(const long long *)x, b = *(const long long *)y;
    return (a > b) - (a < b);
}

static long long a[200005];

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    char *out = malloc((size_t)t * 8 + 1);
    size_t pos = 0;
    for (int tc = 0; tc < t; tc++) {
        int n;
        long long d;
        if (scanf("%d %lld", &n, &d) != 2) return 0;
        for (int i = 0; i < n; i++)
            if (scanf("%lld", &a[i]) != 1) return 0;
        qsort(a, n, sizeof(long long), cmp);
        int shelves = 0;
        long long start = 0;
        for (int i = 0; i < n; i++) {
            if (shelves == 0 || a[i] - start > d) {
                shelves++;
                start = a[i];
            }
        }
        pos += sprintf(out + pos, "%d\n", shelves);
    }
    fwrite(out, 1, pos, stdout);
    free(out);
    return 0;
}
