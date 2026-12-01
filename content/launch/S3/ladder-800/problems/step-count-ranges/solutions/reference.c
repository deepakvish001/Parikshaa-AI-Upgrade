#include <stdio.h>
#include <stdlib.h>

/* steps(x) = (x / 7) weeks + the first x % 7 plan days; answer steps(r) - steps(l - 1). */
int main(void) {
    long long pre[8] = {0};
    for (int j = 0; j < 7; j++) {
        long long a;
        if (scanf("%lld", &a) != 1) return 0;
        pre[j + 1] = pre[j] + a;
    }
    long long week = pre[7];
    int q;
    if (scanf("%d", &q) != 1) return 0;
    char *out = malloc((size_t)q * 24 + 1);
    size_t pos = 0;
    for (int qi = 0; qi < q; qi++) {
        long long l, r;
        if (scanf("%lld %lld", &l, &r) != 2) return 0;
        long long upto_r = (r / 7) * week + pre[r % 7];
        long long upto_l = ((l - 1) / 7) * week + pre[(l - 1) % 7];
        pos += sprintf(out + pos, "%lld\n", upto_r - upto_l);
    }
    fwrite(out, 1, pos, stdout);
    free(out);
    return 0;
}
