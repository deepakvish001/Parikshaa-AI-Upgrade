#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long total, pre, suf, best;
} Sum;
#define NEG (-1000000000000000000LL)
static int L[600005], R[600005];
static Sum S[600005];
static int used = 1;

static long long more(long long a, long long b) {
    return a > b ? a : b;
}

static Sum join(Sum a, Sum b) {
    Sum c = {more(NEG, a.total + b.total), more(a.pre, a.total + b.pre), more(b.suf, b.total + a.suf),
             more(more(a.best, b.best), a.suf + b.pre)};
    return c;
}

static int put(int old, int lo, int hi, int pos, long long x) {
    int node = used++;
    L[node] = L[old];
    R[node] = R[old];
    if (lo == hi) {
        Sum leaf = {x, x, x, x};
        S[node] = leaf;
        return node;
    }
    int mid = (lo + hi) / 2;
    if (pos <= mid) L[node] = put(L[old], lo, mid, pos, x);
    else R[node] = put(R[old], mid + 1, hi, pos, x);
    S[node] = join(S[L[node]], S[R[node]]);
    return node;
}

static Sum read_range(int node, int lo, int hi, int first, int last) {
    if (!node || (first <= lo && hi <= last)) return S[node];
    int mid = (lo + hi) / 2;
    if (last <= mid) return read_range(L[node], lo, mid, first, last);
    if (first > mid) return read_range(R[node], mid + 1, hi, first, last);
    return join(read_range(L[node], lo, mid, first, last), read_range(R[node], mid + 1, hi, first, last));
}

static int by_value(const void* a, const void* b) {
    long long x = *(const long long*)a, y = *(const long long*)b;
    return (x > y) - (x < y);
}
/* ok[i] is 1 when some shelf of question i is open, and best[i] is then its answer. */
void best_block(int n, const int* g, const int* y, int q, const int* l, const int* r, const int* year, int* ok, long long* best) {
    long long* order = (long long*)malloc(n * sizeof(long long));
    int* root = (int*)calloc(n + 1, sizeof(int));
    Sum none = {NEG, NEG, NEG, NEG};
    S[0] = none;
    used = 1;
    for (int i = 0; i < n; i++) order[i] = (long long)y[i] * 100000 + i;
    qsort(order, n, sizeof(long long), by_value);
    for (int j = 0; j < n; j++) {
        int i = (int)(order[j] % 100000);
        root[j + 1] = put(root[j], 1, n, i + 1, g[i]);
    }
    for (int i = 0; i < q; i++) {
        int lo = 0, hi = n;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (order[mid] / 100000 <= year[i]) lo = mid + 1;
            else hi = mid;
        }
        long long found = read_range(root[lo], 1, n, l[i], r[i]).best;
        ok[i] = found > NEG / 2;
        best[i] = ok[i] ? found : 0;
    }
    free(order);
    free(root);
}

int main(void) {
    static int g[30005], y[30005], l[15005], r[15005], year[15005], ok[15005];
    static long long best[15005];
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &g[i]);
    for (int i = 0; i < n; i++) scanf("%d", &y[i]);
    for (int i = 0; i < q; i++) scanf("%d %d %d", &l[i], &r[i], &year[i]);
    best_block(n, g, y, q, l, r, year, ok, best);
    for (int i = 0; i < q; i++) {
        if (ok[i]) printf("%lld\n", best[i]);
        else printf("NONE\n");
    }
    return 0;
}
