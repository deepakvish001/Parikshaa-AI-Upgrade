#include <stdio.h>
#include <stdlib.h>

/* A group is encoded as (n - count) * B + code, so sorting the codes puts more slips first,
   and on an equal count the smaller code first. */
#define B 1000000001LL

static int cmp(const void *x, const void *y) {
    long long a = *(const long long *)x, b = *(const long long *)y;
    return (a > b) - (a < b);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long *a = malloc(sizeof(long long) * (size_t)n);
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    qsort(a, (size_t)n, sizeof(long long), cmp);
    long long *groups = malloc(sizeof(long long) * (size_t)n);
    int g = 0;
    for (int i = 0; i < n;) {
        int j = i;
        while (j < n && a[j] == a[i]) j++;
        groups[g++] = (long long)(n - (j - i)) * B + a[i];
        i = j;
    }
    qsort(groups, (size_t)g, sizeof(long long), cmp);
    char *out = malloc((size_t)n * 12 + 2);
    size_t len = 0;
    for (int t = 0; t < g; t++) {
        int c = n - (int)(groups[t] / B);
        long long v = groups[t] % B;
        for (int r = 0; r < c; r++) {
            if (len > 0) out[len++] = ' ';
            len += (size_t)sprintf(out + len, "%lld", v);
        }
    }
    out[len++] = '\n';
    fwrite(out, 1, len, stdout);
    free(a);
    free(groups);
    free(out);
    return 0;
}
