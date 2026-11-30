#include <stdio.h>
#include <stdlib.h>

/* 2 arrays used as stacks with 1 shared height h: plates[i] is a weight and best[i] the
   heaviest of plates 0..i. A push writes both, a pop is h--, and best[h - 1] is the answer. */
static char buf[1 << 21];
static size_t pos, len;
static int plates[100005], best[100005];

static int nextCmd(void) {
    while (pos < len && buf[pos] != '+' && buf[pos] != '-') pos++;
    return buf[pos++];
}

static int next(void) {
    while (pos < len && (buf[pos] < '0' || buf[pos] > '9')) pos++;
    int v = 0;
    while (pos < len && buf[pos] >= '0' && buf[pos] <= '9') v = v * 10 + (buf[pos++] - '0');
    return v;
}

int main(void) {
    len = fread(buf, 1, sizeof(buf), stdin);
    int q = next();
    char *out = malloc((size_t)q * 9 + 1);
    size_t olen = 0;
    int h = 0;
    for (int i = 0; i < q; i++) {
        if (nextCmd() == '+') {
            int w = next();
            plates[h] = w;
            best[h] = (h == 0 || w > best[h - 1]) ? w : best[h - 1];
            h++;
        } else if (h > 0) {
            h--;
        }
        if (h > 0) olen += sprintf(out + olen, "%d\n", best[h - 1]);
        else olen += sprintf(out + olen, "EMPTY\n");
    }
    fwrite(out, 1, olen, stdout);
    free(out);
    return 0;
}
