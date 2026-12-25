#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long total, smallest, start, end, inside, start1, end1, inside1, largest;
} Part;

static Part tree[70000];

static long long big2(long long a, long long b) {
    return a > b ? a : b;
}

static Part none(void) {
    Part c = {0, 0, 0, 0, 0, 0, 0, 0, -1000000000000000000LL};
    return c;
}

static Part leaf_part(long long x) {
    long long k = big2(x, 0);
    Part c = {x, x < 0 ? x : 0, k, k, k, k, k, k, x};
    return c;
}

static Part join(Part a, Part b) {
    Part c;
    c.total = a.total + b.total;
    c.smallest = a.smallest < b.smallest ? a.smallest : b.smallest;
    c.start = big2(a.start, a.total + b.start);
    c.end = big2(b.end, b.total + a.end);
    c.inside = big2(big2(a.inside, b.inside), a.end + b.start);
    c.start1 = big2(big2(a.start1, a.total + b.start1), a.total - a.smallest + b.start);
    c.end1 = big2(big2(b.end1, b.total + a.end1), b.total - b.smallest + a.end);
    c.inside1 = big2(big2(a.inside1, b.inside1), big2(a.end1 + b.start, a.end + b.start1));
    c.largest = big2(a.largest, b.largest);
    return c;
}
/* events: q rows of {type, a, b}. Writes the type 2 answers into out and returns how many. */
int best_stretch(int n, const int* v, int q, const int* events, long long* out) {
    int size = 1, count = 0;
    while (size < n) size *= 2;
    for (int k = 0; k < 2 * size; k++) tree[k] = none();
    for (int i = 0; i < n; i++) tree[size + i] = leaf_part(v[i]);
    for (int k = size - 1; k > 0; k--) tree[k] = join(tree[2 * k], tree[2 * k + 1]);
    for (int t = 0; t < q; t++) {
        const int* e = events + 3 * t;
        if (e[0] == 1) {
            int k = size + e[1] - 1;
            tree[k] = leaf_part(e[2]);
            for (k /= 2; k > 0; k /= 2) tree[k] = join(tree[2 * k], tree[2 * k + 1]);
            continue;
        }
        int left[64], right[64], a = 0, b = 0;
        for (int lo = size + e[1] - 1, hi = size + e[2]; lo < hi; lo /= 2, hi /= 2) {
            if (lo & 1) left[a++] = lo++;
            if (hi & 1) right[b++] = --hi;
        }
        while (b > 0) left[a++] = right[--b];
        Part acc = none();
        for (int k = 0; k < a; k++) acc = join(acc, tree[left[k]]);
        out[count++] = acc.largest > 0 ? acc.inside1 : acc.largest;
    }
    return count;
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* v = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &v[i]);
    int* events = (int*)malloc(3 * q * sizeof(int));
    for (int i = 0; i < 3 * q; i++) scanf("%d", &events[i]);
    long long* out = (long long*)malloc(q * sizeof(long long));
    int count = best_stretch(n, v, q, events, out);
    for (int i = 0; i < count; i++) printf("%lld\n", out[i]);
    return 0;
}
