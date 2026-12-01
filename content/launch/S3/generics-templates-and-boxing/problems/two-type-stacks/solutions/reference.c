#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* C has no templates, so each stack is its own array with its own top. */
static int nums[100000];
static char words[100000][11];
static int numTop = 0, wordTop = 0;
static char out[1 << 21];
static int outLen = 0;

static void put(const char *s) {
    size_t n = strlen(s);
    memcpy(out + outLen, s, n);
    outLen += (int)n;
    out[outLen++] = '\n';
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    char op[16], s[16], line[32];
    for (int i = 0; i < q; i++) {
        if (scanf("%15s", op) != 1) break;
        if (strcmp(op, "pushn") == 0) {
            int x;
            if (scanf("%d", &x) != 1) break;
            nums[numTop++] = x;
        } else if (strcmp(op, "pushw") == 0) {
            if (scanf("%15s", s) != 1) break;
            strcpy(words[wordTop++], s);
        } else if (strcmp(op, "popn") == 0) {
            if (numTop == 0) put("EMPTY");
            else {
                sprintf(line, "%d", nums[--numTop]);
                put(line);
            }
        } else if (strcmp(op, "popw") == 0) {
            if (wordTop == 0) put("EMPTY");
            else put(words[--wordTop]);
        } else {
            sprintf(line, "%d %d", numTop, wordTop);
            put(line);
        }
    }
    fwrite(out, 1, outLen, stdout);
    return 0;
}
