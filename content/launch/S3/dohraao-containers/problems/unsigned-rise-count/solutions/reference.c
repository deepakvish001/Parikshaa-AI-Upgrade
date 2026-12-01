#include <stdio.h>
#include <stdlib.h>

/* The readings are compared as they are read, so only the previous reading is kept.
   The counter i is a plain int, and the loop never subtracts from an unsigned size. */
int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    char *out = malloc((size_t)q * 8 + 16);
    size_t len = 0;
    for (int j = 0; j < q; j++) {
        int k, prev = 0, rises = 0;
        if (scanf("%d", &k) != 1) return 0;
        for (int i = 0; i < k; i++) {
            int v;
            if (scanf("%d", &v) != 1) return 0;
            if (i > 0 && prev < v) rises++;
            prev = v;
        }
        len += sprintf(out + len, "%d\n", rises);
    }
    fwrite(out, 1, len, stdout);
    free(out);
    return 0;
}
