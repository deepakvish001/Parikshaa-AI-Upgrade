#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* l + (l + 1) + ... + r = (l + r) * (r - l + 1) / 2, all in long long. */
long long strip_total(long long l, long long r) {
    long long count = r - l + 1;
    long long pair = l + r;
    return pair * count / 2;
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    char *out = malloc((size_t)q * 22 + 1);
    size_t len = 0;
    for (int i = 0; i < q; i++) {
        long long l, r;
        if (scanf("%lld %lld", &l, &r) != 2) break;
        len += (size_t)sprintf(out + len, "%lld\n", strip_total(l, r));
    }
    fwrite(out, 1, len, stdout);
    free(out);
    return 0;
}
