#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* C has no priority queue: a binary min-heap in an array. h[0] is the smallest; the children
   of h[i] are h[2i+1] and h[2i+2]. Values fit in int and we only compare them, never subtract. */
static int *h;
static int n;

static void push(int x) {
    int i = n++;
    h[i] = x;
    while (i > 0 && h[(i - 1) / 2] > h[i]) {
        int p = (i - 1) / 2, t = h[p];
        h[p] = h[i];
        h[i] = t;
        i = p;
    }
}

static int pop(void) {
    int top = h[0];
    h[0] = h[--n];
    int i = 0;
    for (;;) {
        int l = 2 * i + 1, r = l + 1, m = i;
        if (l < n && h[l] < h[m]) m = l;
        if (r < n && h[r] < h[m]) m = r;
        if (m == i) break;
        int t = h[m];
        h[m] = h[i];
        h[i] = t;
        i = m;
    }
    return top;
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    h = malloc(sizeof(int) * ((size_t)q + 1));
    char *out = malloc((size_t)q * 13 + 16);
    size_t len = 0;
    char cmd[8];
    for (int i = 0; i < q; i++) {
        if (scanf("%7s", cmd) != 1) return 0;
        if (strcmp(cmd, "push") == 0) {
            int x;
            if (scanf("%d", &x) != 1) return 0;
            push(x);
        } else if (n > 0) {
            len += sprintf(out + len, "%d\n", pop());
        } else {
            len += sprintf(out + len, "EMPTY\n");
        }
    }
    fwrite(out, 1, len, stdout);
    free(out);
    free(h);
    return 0;
}
