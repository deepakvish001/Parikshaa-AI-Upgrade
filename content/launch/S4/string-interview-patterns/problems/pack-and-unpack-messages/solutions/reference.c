#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MAXL 400005

static char tok[MAXL];
static char out[1100000];
static size_t len = 0;

static void put(const char *s, size_t n) {
    memcpy(out + len, s, n);
    len += n;
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    char kind[16];
    while (q--) {
        scanf("%15s", kind);
        if (strcmp(kind, "ENCODE") == 0) {
            int k;
            scanf("%d", &k);
            for (int t = 0; t < k; t++) {
                scanf("%400004s", tok);
                size_t n = strlen(tok);
                len += (size_t)sprintf(out + len, "%zu#", n);
                put(tok, n);
            }
            put("\n", 1);
        } else {
            scanf("%400004s", tok);
            size_t n = strlen(tok);
            /* first pass: count the words, so the count can be printed before them */
            size_t i = 0, count = 0;
            while (i < n) {
                size_t length = 0;
                while (tok[i] != '#') length = length * 10 + (size_t)(tok[i++] - '0');
                i += 1 + length;
                count++;
            }
            len += (size_t)sprintf(out + len, "%zu", count);
            i = 0;
            while (i < n) {
                size_t length = 0;
                while (tok[i] != '#') length = length * 10 + (size_t)(tok[i++] - '0');
                i++;
                put(" ", 1);
                put(tok + i, length);
                i += length;
            }
            put("\n", 1);
        }
    }
    fwrite(out, 1, len, stdout);
    return 0;
}
