#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* C has no classes: an array holds every counter's own count, and one global holds the total. */
static long long total = 0;

int main(void) {
    int k, q;
    if (scanf("%d %d", &k, &q) != 2) return 0;
    long long *sold = calloc((size_t)k + 1, sizeof(long long));
    char *out = malloc((size_t)q * 8 + 16);
    size_t len = 0;
    char op[8];
    for (int j = 0; j < q; j++) {
        if (scanf("%7s", op) != 1) break;
        if (strcmp(op, "total") == 0) {
            len += sprintf(out + len, "%lld\n", total);
        } else {
            int i;
            if (scanf("%d", &i) != 1) break;
            if (op[0] == 'i') {
                sold[i]++;
                total++;
            } else {
                len += sprintf(out + len, "%lld\n", sold[i]);
            }
        }
    }
    fwrite(out, 1, len, stdout);
    free(sold);
    free(out);
    return 0;
}
