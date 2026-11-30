#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* A plain array keeps the order and the repeats. Removing at position i shifts the tail 1
   place left with memmove. drop-value finds the first copy with a loop and removes it the
   same way. n and q are at most 5000, so O(n) per command is fast enough. */
static int a[5000];

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    for (int j = 0; j < n; j++) scanf("%d", &a[j]);
    int len = n;
    char op[16];
    for (int k = 0; k < q; k++) {
        int x, i = -1;
        if (scanf("%15s %d", op, &x) != 2) return 0;
        if (strcmp(op, "drop-at") == 0) {
            i = x - 1;
        } else {
            for (int j = 0; j < len; j++)
                if (a[j] == x) { i = j; break; }
        }
        if (i >= 0) {
            memmove(a + i, a + i + 1, (size_t)(len - i - 1) * sizeof(int));
            len--;
        }
    }
    char *out = malloc((size_t)len * 8 + 16);
    size_t w = 0;
    for (int j = 0; j < len; j++) w += sprintf(out + w, j ? " %d" : "%d", a[j]);
    if (len == 0) w += sprintf(out + w, "EMPTY");
    out[w++] = '\n';
    fwrite(out, 1, w, stdout);
    free(out);
    return 0;
}
