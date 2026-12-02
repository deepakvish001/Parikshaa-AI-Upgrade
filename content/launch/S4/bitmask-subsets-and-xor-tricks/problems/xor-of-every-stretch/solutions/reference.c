#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    char *out = malloc((size_t)t * 24 + 1);
    size_t len = 0;
    while (t--) {
        int n;
        scanf("%d", &n);
        long long s1 = 0, allx = 0;
        for (long long i = 1; i <= n; i++) {
            long long v;
            scanf("%lld", &v);
            /* i * (n - i + 1) is odd exactly when i and n - i + 1 are both odd */
            if ((i * (n - i + 1)) % 2 == 1) s1 ^= v;
            allx ^= v;
        }
        long long s2 = ((n - 1) % 2 == 1) ? allx : 0;
        len += (size_t)sprintf(out + len, "%lld %lld\n", s1, s2);
    }
    fwrite(out, 1, len, stdout);
    free(out);
    return 0;
}
