#include <stdio.h>
#include <stdlib.h>

/* C has no next_permutation, so we write it: the same 4 steps as C++.
   1. find the last i with a[i] < a[i + 1]; if there is none, a is the last arrangement.
   2. find the last j with a[j] > a[i].  3. swap them.  4. reverse everything after i. */
static int n, d, a[9], best[9];

static int asc(const void *p, const void *q) {
    int x = *(const int *)p, y = *(const int *)q;
    return (x > y) - (x < y);
}

static int next_perm(void) {
    int i = n - 2, j = n - 1, t;
    while (i >= 0 && a[i] >= a[i + 1]) i--;
    if (i < 0) return 0;
    while (a[j] <= a[i]) j--;
    t = a[i]; a[i] = a[j]; a[j] = t;
    for (int l = i + 1, r = n - 1; l < r; l++, r--) {
        t = a[l]; a[l] = a[r]; a[r] = t;
    }
    return 1;
}

int main(void) {
    if (scanf("%d %d", &n, &d) != 2) return 0;
    for (int k = 0; k < n; k++)
        if (scanf("%d", &a[k]) != 1) return 0;
    qsort(a, n, sizeof(int), asc);
    int count = 0, found = 0;
    do {
        int ok = 1;
        for (int i = 0; i + 1 < n; i++)
            if (abs(a[i] - a[i + 1]) < d) { ok = 0; break; }
        if (ok) {
            count++;
            if (!found) {
                found = 1;
                for (int k = 0; k < n; k++) best[k] = a[k];
            }
        }
    } while (next_perm());
    char out[256];
    int len = sprintf(out, "%d\n", count);
    if (!found) len += sprintf(out + len, "NONE\n");
    else
        for (int k = 0; k < n; k++) len += sprintf(out + len, "%d%c", best[k], k + 1 < n ? ' ' : '\n');
    fputs(out, stdout);
    return 0;
}
