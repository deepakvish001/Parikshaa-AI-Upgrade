#include <stdio.h>
#include <stdlib.h>

/* The sorting route: sort each register and drop its repeats, put the 3 cleaned registers
   together, sort again, and print every id that now appears 2 or 3 times in a row. */
static int cmp(const void *p, const void *q) {
    int x = *(const int *)p, y = *(const int *)q;
    return (x > y) - (x < y);
}

int main(void) {
    int total = 0;
    int *all = NULL;
    for (int r = 0; r < 3; r++) {
        int k;
        if (scanf("%d", &k) != 1) return 0;
        int *a = malloc(sizeof(int) * (size_t)k);
        for (int i = 0; i < k; i++) scanf("%d", &a[i]);
        qsort(a, (size_t)k, sizeof(int), cmp);
        all = realloc(all, sizeof(int) * (size_t)(total + k));
        for (int i = 0; i < k; i++)
            if (i == 0 || a[i] != a[i - 1]) all[total++] = a[i];   /* keep 1 copy per register */
        free(a);
    }
    qsort(all, (size_t)total, sizeof(int), cmp);
    int *ans = malloc(sizeof(int) * (size_t)(total + 1));
    int k = 0;
    for (int i = 0; i < total;) {
        int j = i;
        while (j < total && all[j] == all[i]) j++;
        if (j - i >= 2) ans[k++] = all[i];
        i = j;
    }
    char *out = malloc((size_t)k * 12 + 16);
    size_t len = (size_t)sprintf(out, "%d\n", k);
    for (int i = 0; i < k; i++) len += (size_t)sprintf(out + len, i + 1 < k ? "%d " : "%d\n", ans[i]);
    fwrite(out, 1, len, stdout);
    free(out);
    free(ans);
    free(all);
    return 0;
}
