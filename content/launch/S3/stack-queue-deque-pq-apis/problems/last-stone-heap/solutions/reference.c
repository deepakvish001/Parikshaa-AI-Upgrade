#include <stdio.h>
#include <stdlib.h>

/* C has no priority queue, so this is a small binary max-heap of long long weights
   (they reach 10^12, past a 32-bit int). The root h[0] is always the heaviest block. */
static long long *h;
static int hs;

static void down(int c) {
    for (;;) {
        int l = 2 * c + 1, r = l + 1, s = c;
        if (l < hs && h[l] > h[s]) s = l;
        if (r < hs && h[r] > h[s]) s = r;
        if (s == c) return;
        long long t = h[c]; h[c] = h[s]; h[s] = t;
        c = s;
    }
}

static void push(long long v) {
    int c = hs++;
    h[c] = v;
    while (c > 0 && h[c] > h[(c - 1) / 2]) {
        long long t = h[c]; h[c] = h[(c - 1) / 2]; h[(c - 1) / 2] = t;
        c = (c - 1) / 2;
    }
}

static long long pop(void) {
    long long top = h[0];
    h[0] = h[--hs];
    down(0);
    return top;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    h = malloc(sizeof(long long) * (size_t)(n + 1));
    for (int i = 0; i < n; i++)
        if (scanf("%lld", &h[i]) != 1) return 0;
    hs = n;
    for (int i = n / 2 - 1; i >= 0; i--) down(i);
    long long smashes = 0;
    while (hs >= 2) {
        long long x = pop(), y = pop();
        smashes++;
        if (x != y) push(x - y);
    }
    printf("%lld %lld\n", hs ? h[0] : 0LL, smashes);
    free(h);
    return 0;
}
