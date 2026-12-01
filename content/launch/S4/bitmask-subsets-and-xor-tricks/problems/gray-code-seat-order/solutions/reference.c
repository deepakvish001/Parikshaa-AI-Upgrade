#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    char *out = malloc((size_t)q * 22 + 1);
    size_t len = 0;
    char kind[8];
    while (q--) {
        unsigned long long val, ans;
        scanf("%7s %llu", kind, &val);
        if (strcmp(kind, "pos") == 0) {
            ans = val ^ (val >> 1);
        } else {
            /* undo the Gray step: XOR all the right shifts of the code */
            unsigned long long x = val;
            x ^= x >> 1;
            x ^= x >> 2;
            x ^= x >> 4;
            x ^= x >> 8;
            x ^= x >> 16;
            x ^= x >> 32;
            ans = x;
        }
        len += (size_t)sprintf(out + len, "%llu\n", ans);
    }
    fwrite(out, 1, len, stdout);
    free(out);
    return 0;
}
