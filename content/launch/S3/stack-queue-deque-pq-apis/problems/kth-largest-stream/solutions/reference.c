#include <stdio.h>
#include <stdlib.h>

/* C has no heap type, so this is a small binary MIN-heap in an array: h[0] is the smallest,
   and the children of h[i] are h[2i + 1] and h[2i + 2]. It holds the k largest scores. */
static char buf[1 << 21];
static size_t pos, len;
static int h[100005], sz;

static int next(void) {
    while (pos < len && (buf[pos] < '0' || buf[pos] > '9')) pos++;
    int v = 0;
    while (pos < len && buf[pos] >= '0' && buf[pos] <= '9') v = v * 10 + (buf[pos++] - '0');
    return v;
}

static void up(int i) {
    while (i > 0 && h[(i - 1) / 2] > h[i]) {
        int p = (i - 1) / 2, tmp = h[p];
        h[p] = h[i];
        h[i] = tmp;
        i = p;
    }
}

static void down(int i) {
    for (;;) {
        int s = i, l = 2 * i + 1, r = 2 * i + 2;
        if (l < sz && h[l] < h[s]) s = l;
        if (r < sz && h[r] < h[s]) s = r;
        if (s == i) return;
        int tmp = h[s];
        h[s] = h[i];
        h[i] = tmp;
        i = s;
    }
}

int main(void) {
    len = fread(buf, 1, sizeof(buf), stdin);
    int n = next(), k = next();
    char *out = malloc((size_t)n * 9 + 1);
    size_t olen = 0;
    for (int i = 0; i < n; i++) {
        int x = next();
        if (sz < k) {
            h[sz++] = x;
            up(sz - 1);
        } else if (x > h[0]) {
            h[0] = x;
            down(0);
        }
        if (sz < k) olen += sprintf(out + olen, "-1\n");
        else olen += sprintf(out + olen, "%d\n", h[0]);
    }
    fwrite(out, 1, olen, stdout);
    free(out);
    return 0;
}
