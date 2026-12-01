#include <stdio.h>
#include <stdlib.h>

/* Reduce each time modulo the cycle; green is [0, g). */
int main(void) {
    long long g, y, r;
    int q;
    if (scanf("%lld %lld %lld %d", &g, &y, &r, &q) != 4) return 0;
    long long cycle = g + y + r;
    char *out = malloc((size_t)q * 12 + 1);
    size_t pos = 0;
    for (int j = 0; j < q; j++) {
        long long t;
        if (scanf("%lld", &t) != 1) return 0;
        long long p = t % cycle;
        pos += sprintf(out + pos, "%lld\n", p < g ? 0LL : cycle - p);
    }
    fwrite(out, 1, pos, stdout);
    return 0;
}
