#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long total, pre, suf, most, lpre, lsuf, least;
} Node;

static Node tree[1 << 18];

static long long hi_(long long x, long long y) { return x > y ? x : y; }
static long long lo_(long long x, long long y) { return x < y ? x : y; }

static void leaf(int i, long long v) {
    Node n = {v, hi_(v, 0), hi_(v, 0), hi_(v, 0), lo_(v, 0), lo_(v, 0), lo_(v, 0)};
    tree[i] = n;
}

static void pull(int i) {
    Node l = tree[2 * i], r = tree[2 * i + 1];
    Node n = {l.total + r.total, hi_(l.pre, l.total + r.pre), hi_(r.suf, r.total + l.suf), hi_(hi_(l.most, r.most), l.suf + r.pre),
              lo_(l.lpre, l.total + r.lpre), lo_(r.lsuf, r.total + l.lsuf), lo_(lo_(l.least, r.least), l.lsuf + r.lpre)};
    tree[i] = n;
}

/* a is the list of queues (index 0 is booth 1). change i is (js[i], xs[i]). Writes q answers into out. */
void shortest_walks(int n, long long c, const long long* a, int q, const int* js, const long long* xs, long long* out) {
    int size = 1;
    while (size < n) size *= 2;
    for (int i = 0; i < size; i++) leaf(size + i, i < n ? a[i] - c : 0);
    for (int i = size - 1; i > 0; i--) pull(i);
    for (int k = 0; k < q; k++) {
        int i = size + js[k] - 1;
        leaf(i, xs[k] - c);
        for (i /= 2; i > 0; i /= 2) pull(i);
        if (tree[1].total > 0) {
            out[k] = -1;
        } else {
            long long block = hi_(tree[1].most, tree[1].total - tree[1].least);
            out[k] = (block + c - 1) / c;
        }
    }
}

int main(void) {
    static long long a[30005], xs[30005], out[30005];
    static int js[30005];
    int n, q;
    long long c;
    if (scanf("%d %d %lld", &n, &q, &c) != 3) return 0;
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    for (int i = 0; i < q; i++) scanf("%d %lld", &js[i], &xs[i]);
    shortest_walks(n, c, a, q, js, xs, out);
    for (int i = 0; i < q; i++) printf("%lld\n", out[i]);
    return 0;
}
