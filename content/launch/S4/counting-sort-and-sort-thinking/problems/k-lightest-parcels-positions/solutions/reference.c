#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Each parcel is encoded as weight * M + position, so sorting the codes sorts by weight, then by position. */
#define M 200001LL

static int cmp(const void *x, const void *y) {
    long long a = *(const long long *)x, b = *(const long long *)y;
    return (a > b) - (a < b);
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    long long *code = malloc(sizeof(long long) * (size_t)n);
    for (int i = 0; i < n; i++) {
        long long w;
        scanf("%lld", &w);
        code[i] = w * M + (i + 1);
    }
    qsort(code, (size_t)n, sizeof(long long), cmp);
    char *take = calloc((size_t)n + 1, 1);
    for (int j = 0; j < k; j++) take[code[j] % M] = 1;
    char *out = malloc((size_t)k * 8 + 2);
    size_t len = 0;
    for (int p = 1; p <= n; p++) {
        if (take[p]) {
            if (len > 0) out[len++] = ' ';
            len += (size_t)sprintf(out + len, "%d", p);
        }
    }
    out[len++] = '\n';
    fwrite(out, 1, len, stdout);
    free(code);
    free(take);
    free(out);
    return 0;
}
