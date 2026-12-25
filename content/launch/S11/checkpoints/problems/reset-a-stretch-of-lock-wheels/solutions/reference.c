#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { int left, right, count; long long total; } Node;
static Node* tree;
static int* values;

static int by_value(const void* a, const void* b) {
    int x = *(const int*)a, y = *(const int*)b;
    return (x > y) - (x < y);
}

static long long smallest(int u, int w, int c, int size) {
    int lo = 0, hi = size - 1;
    long long got = 0;
    while (lo < hi) {
        int here = tree[tree[w].left].count - tree[tree[u].left].count;
        int mid = (lo + hi) / 2;
        if (c <= here) {
            u = tree[u].left, w = tree[w].left, hi = mid;
        } else {
            c -= here;
            got += tree[tree[w].left].total - tree[tree[u].left].total;
            u = tree[u].right, w = tree[w].right, lo = mid + 1;
        }
    }
    return got + 1LL * c * values[lo];
}
/* l[i], r[i] are 1-based. Write one answer per question into answers. */
void fewest_turns(int k, int n, const int* a, int q, const int* l, const int* r, long long* answers) {
    int* gap = calloc(n, sizeof(int));
    for (int i = 1; i < n; i++) gap[i] = (a[i] - a[i - 1] + k) % k;
    values = malloc(n * sizeof(int));
    memcpy(values, gap, n * sizeof(int));
    qsort(values, n, sizeof(int), by_value);
    int size = 0;
    for (int i = 0; i < n; i++)
        if (size == 0 || values[size - 1] != values[i]) values[size++] = values[i];
    tree = calloc((size_t)n * 19 + 1, sizeof(Node));
    int used = 1;
    int* roots = calloc(n + 1, sizeof(int));
    long long* whole = calloc(n + 1, sizeof(long long));
    for (int i = 0; i < n; i++) {
        int v = gap[i];
        int pos = (int)((int*)bsearch(&v, values, size, sizeof(int), by_value) - values);
        int old = roots[i], lo = 0, hi = size - 1;
        roots[i + 1] = used;
        while (1) {
            int node = used++;
            tree[node] = tree[old];
            tree[node].count++;
            tree[node].total += v;
            if (lo == hi) break;
            int mid = (lo + hi) / 2;
            if (pos <= mid) { old = tree[old].left; tree[node].left = used; hi = mid; }
            else { old = tree[old].right; tree[node].right = used; lo = mid + 1; }
        }
        whole[i + 1] = whole[i] + v;
    }
    for (int j = 0; j < q; j++) {
        long long x = a[l[j] - 1] % k, y = (k - a[r[j] - 1]) % k;
        if (x > y) { long long t = x; x = y; y = t; }
        int inner = r[j] - l[j];
        long long everything = whole[r[j]] - whole[l[j]] + x + y;
        long long want = inner + 2 - everything / k;
        long long extra[3] = {0, x, x + y}, best = -1;
        for (int taken = 0; taken <= 2; taken++) {
            long long rest = want - taken;
            if (rest < 0 || rest > inner) continue;
            long long value = extra[taken] + (rest ? smallest(roots[l[j]], roots[r[j]], rest, size) : 0);
            if (best < 0 || value < best) best = value;
        }
        answers[j] = best;
    }
}

int main(void) {
    int n, q, k;
    if (scanf("%d %d %d", &n, &q, &k) != 3) return 0;
    int* a = malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    int* l = malloc(q * sizeof(int));
    int* r = malloc(q * sizeof(int));
    for (int i = 0; i < q; i++) scanf("%d %d", &l[i], &r[i]);
    long long* answers = malloc(q * sizeof(long long));
    fewest_turns(k, n, a, q, l, r, answers);
    for (int i = 0; i < q; i++) printf("%lld\n", answers[i]);
    return 0;
}
