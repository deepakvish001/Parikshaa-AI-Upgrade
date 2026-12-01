#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    char *out = malloc((size_t)t * 12 + 16);
    size_t olen = 0;
    while (t--) {
        long long w, a, b;
        if (scanf("%lld %lld %lld", &w, &a, &b) != 3) break;
        /* Seats are numbered from 1, so shift to 0 first, divide, and shift back. */
        long long ra = (a - 1) / w + 1, ca = (a - 1) % w + 1;
        long long rb = (b - 1) / w + 1, cb = (b - 1) % w + 1;
        long long d = llabs(ra - rb) + llabs(ca - cb);
        olen += (size_t)sprintf(out + olen, "%lld\n", d);
    }
    fwrite(out, 1, olen, stdout);
    free(out);
    return 0;
}
