#include <stdio.h>
#include <stdlib.h>

/* C has no built-in hash map, so we sort the badges: equal badges then sit next to each other,
   and each run of equal badges is one badge with its count. */
static int badges[100000];

static int cmp_int(const void *x, const void *y) {
    int a = *(const int *)x, b = *(const int *)y;
    return (a > b) - (a < b);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &badges[i]);
    qsort(badges, n, sizeof(int), cmp_int);
    int best = 0, best_count = n + 1;
    int i = 0;
    while (i < n) {
        int j = i;
        while (j < n && badges[j] == badges[i]) j++;
        int c = j - i; /* the run badges[i..j-1] */
        /* Runs come in increasing badge order, so a strict < keeps the smaller badge on a tie. */
        if (c < best_count) {
            best = badges[i];
            best_count = c;
        }
        i = j;
    }
    printf("%d %d\n", best, best_count);
    return 0;
}
