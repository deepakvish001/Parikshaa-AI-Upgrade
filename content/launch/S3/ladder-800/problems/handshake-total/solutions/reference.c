#include <stdio.h>
#include <stdlib.h>

/* All pairs of teams minus the pairs inside the block, in 64-bit. */
int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    char *out = malloc((size_t)t * 24 + 1);
    size_t pos = 0;
    for (int tc = 0; tc < t; tc++) {
        long long n, m;
        if (scanf("%lld %lld", &n, &m) != 2) return 0;
        long long all_pairs = n * (n - 1) / 2;
        long long block_pairs = m * (m - 1) / 2;
        pos += sprintf(out + pos, "%lld\n", all_pairs - block_pairs);
    }
    fwrite(out, 1, pos, stdout);
    free(out);
    return 0;
}
