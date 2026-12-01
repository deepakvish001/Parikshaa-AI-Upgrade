#include <stdio.h>
#include <stdlib.h>

static int cmp(const void *a, const void *b) {
    int x = *(const int *)a, y = *(const int *)b;
    return (x > y) - (x < y);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int *d = malloc(sizeof(int) * (size_t)(n + 1));
    for (int i = 0; i < n; i++) scanf("%d", &d[i]);
    qsort(d, (size_t)n, sizeof(int), cmp);   /* the changes, smallest first */
    char *out = malloc((size_t)30000 * 24 + 64);
    size_t len = 0;
    int count = 0;
    for (int i = 0; i + 2 < n; i++) {
        if (i > 0 && d[i] == d[i - 1]) continue;
        int l = i + 1, r = n - 1;
        while (l < r) {
            int s = d[i] + d[l] + d[r];
            if (s < 0) {
                l++;
            } else if (s > 0) {
                r--;
            } else {
                count++;
                len += (size_t)sprintf(out + len, "%d %d %d\n", d[i], d[l], d[r]);
                l++;
                r--;
                while (l < r && d[l] == d[l - 1]) l++;
                while (l < r && d[r] == d[r + 1]) r--;
            }
        }
    }
    printf("%d\n", count);
    fwrite(out, 1, len, stdout);
    free(out);
    free(d);
    return 0;
}
