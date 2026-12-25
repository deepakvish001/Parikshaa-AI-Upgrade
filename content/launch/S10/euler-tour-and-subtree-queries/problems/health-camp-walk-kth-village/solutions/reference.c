#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int low[262144], cnt[262144], extra[262144];
static void pull(int i) {
    int a = low[2 * i], b = low[2 * i + 1];
    low[i] = (a < b ? a : b) + extra[i];
    cnt[i] = (a <= b ? cnt[2 * i] : 0) + (b <= a ? cnt[2 * i + 1] : 0);
}
static void apply(int i, int delta) {
    low[i] += delta;
    extra[i] += delta;
}
static void cover(int base, int left, int right, int delta) {
    int first = left + base, last = right + base - 1;
    for (int a = first, b = last + 1; a < b; a >>= 1, b >>= 1) {
        if (a & 1) apply(a++, delta);
        if (b & 1) apply(--b, delta);
    }
    for (int i = first >> 1; i > 0; i >>= 1) pull(i);
    for (int i = last >> 1; i > 0; i >>= 1) pull(i);
}

/* Event i is {type, x}. Write the type 2 answers into out and return how many. */
int camp_stops(int n, const int *parent, int q, const int (*events)[2], int *out) {
    static int head[50005], nxt[50005], order[50005], stack[50005], tin[50005], size[50005], kids[50005];
    static char closed[50005];
    for (int v = n; v >= 2; v--) {
        nxt[v] = head[parent[v]];
        head[parent[v]] = v;
    }
    int depth = 0, len = 0;
    stack[depth++] = 1;
    while (depth > 0) {
        int v = stack[--depth];
        tin[v] = len;
        order[len++] = v;
        size[v] = 1;
        int m = 0;
        for (int c = head[v]; c != 0; c = nxt[c]) kids[m++] = c;
        while (m > 0) stack[depth++] = kids[--m];
    }
    for (int i = n - 1; i > 0; i--) size[parent[order[i]]] += size[order[i]];
    int base = 1;
    while (base < n) base *= 2;
    for (int i = 0; i < 2 * base; i++) low[i] = 1000000;
    for (int i = 0; i < n; i++) {
        low[base + i] = 0;
        cnt[base + i] = 1;
    }
    for (int i = base - 1; i > 0; i--) pull(i);
    int count = 0;
    for (int e = 0; e < q; e++) {
        int x = events[e][1];
        if (events[e][0] == 1) {
            closed[x] ^= 1;
            cover(base, tin[x], tin[x] + size[x], closed[x] ? 1 : -1);
        } else {
            if (x > cnt[1]) {
                out[count++] = -1;
                continue;
            }
            int i = 1, want = 0, k = x;
            while (i < base) {
                want -= extra[i];
                i *= 2;
                if (low[i] != want) {
                    i++;
                } else if (cnt[i] < k) {
                    k -= cnt[i];
                    i++;
                }
            }
            out[count++] = order[i - base];
        }
    }
    return count;
}

int main(void) {
    static int parent[50005], events[40005][2], out[40005];
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    for (int v = 2; v <= n; v++) if (scanf("%d", &parent[v]) != 1) return 0;
    for (int i = 0; i < q; i++) if (scanf("%d %d", &events[i][0], &events[i][1]) != 2) return 0;
    int count = camp_stops(n, parent, q, (const int (*)[2])events, out);
    for (int i = 0; i < count; i++) printf("%d\n", out[i]);
    return 0;
}
