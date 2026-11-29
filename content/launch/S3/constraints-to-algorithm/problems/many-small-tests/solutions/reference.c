#include <stdio.h>
#include <stdlib.h>

#define MAXV 1000000

/* One table for all vans; after each van only the slots it used are cleared. */
static char seen[MAXV + 1];
static int vals[200000];

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    char *out = malloc((size_t)t * 8 + 1);
    size_t len = 0;
    for (int k = 0; k < t; k++) {
        int n;
        scanf("%d", &n);
        for (int i = 0; i < n; i++) scanf("%d", &vals[i]);
        int count = 0;
        for (int i = 0; i < n; i++)
            if (!seen[vals[i]]) {
                seen[vals[i]] = 1;
                count++;
            }
        for (int i = 0; i < n; i++) seen[vals[i]] = 0;
        len += (size_t)sprintf(out + len, "%d\n", count);
    }
    fwrite(out, 1, len, stdout);
    free(out);
    return 0;
}
