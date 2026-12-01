#include <stdio.h>
#include <stdlib.h>

/* C has no hash set, so we first replace every value by its rank among the sorted values
   (0..m-1) and keep "is it in the window?" in a plain array. */
static int cmp_int(const void *p, const void *q) {
    int a = *(const int *)p, b = *(const int *)q;
    return (a > b) - (a < b);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int *p = malloc(sizeof(int) * (size_t)n);
    int *id = malloc(sizeof(int) * (size_t)n);
    int *sorted = malloc(sizeof(int) * (size_t)n);
    for (int i = 0; i < n; i++) {
        scanf("%d", &p[i]);
        sorted[i] = p[i];
    }
    qsort(sorted, (size_t)n, sizeof(int), cmp_int);
    int m = 0;
    for (int i = 0; i < n; i++)
        if (i == 0 || sorted[i] != sorted[i - 1]) sorted[m++] = sorted[i];
    for (int i = 0; i < n; i++) {
        int lo = 0, hi = m - 1;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (sorted[mid] < p[i]) lo = mid + 1; else hi = mid;
        }
        id[i] = lo;
    }
    char *in_window = calloc((size_t)m, 1);
    int l = 0;
    long long s = 0, best = 0;
    for (int r = 0; r < n; r++) {
        while (in_window[id[r]]) {
            in_window[id[l]] = 0;
            s -= p[l];
            l++;
        }
        in_window[id[r]] = 1;
        s += p[r];
        if (s > best) best = s;
    }
    printf("%lld\n", best);
    free(p);
    free(id);
    free(sorted);
    free(in_window);
    return 0;
}
