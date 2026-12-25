#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { int block, r, l, id; } Ask;
static int len_[40002], saved_at[130000], saved_value[130000], saved, best, keeping;

static void set_(int at, int v) {
    if (keeping) {
        saved_at[saved] = at;
        saved_value[saved++] = len_[at];
    }
    len_[at] = v;
}

static void light(int p) {
    int a = len_[p - 1], b = len_[p + 1], all = a + b + 1;
    set_(p, all);
    set_(p - a, all);
    set_(p + b, all);
    if (all > best) best = all;
}

static int by_key(const void* x, const void* y) {
    long long a = *(const long long*)x, b = *(const long long*)y;
    return (a > b) - (a < b);
}

static int by_block(const void* x, const void* y) {
    const Ask* a = (const Ask*)x;
    const Ask* b = (const Ask*)y;
    return a->block != b->block ? a->block - b->block : a->r - b->r;
}

static int below(const int* values, int n, int v) {
    int lo = 0, hi = n;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (values[mid] < v) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}

/* Era i is the years x[i] .. y[i]. Writes its length into out[i]. */
void longest_stretches(int n, const int* year, int q, const int* x, const int* y, int* out) {
    long long* by_year = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) by_year[i] = year[i] * 100000LL + i + 1;
    qsort(by_year, n, sizeof(long long), by_key);
    int* pos = (int*)malloc(n * sizeof(int));
    int* values = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) {
        values[i] = (int)(by_year[i] / 100000);
        pos[i] = (int)(by_year[i] % 100000);
    }
    int root = 1;
    while ((root + 1) * (root + 1) <= q) root++;
    int S = n / (root + 1) + 1;
    Ask* asks = (Ask*)malloc(q * sizeof(Ask));
    int m = 0;
    for (int i = 0; i < q; i++) {
        out[i] = 0;
        int l = below(values, n, x[i]), r = below(values, n, y[i] + 1);
        if (l < r) {
            asks[m].block = l / S;
            asks[m].r = r;
            asks[m].l = l;
            asks[m].id = i;
            m++;
        }
    }
    qsort(asks, m, sizeof(Ask), by_block);
    int block = -1, right = 0, edge = 0;
    for (int j = 0; j < m; j++) {
        Ask a = asks[j];
        if (a.block != block) {
            block = a.block;
            edge = (block + 1) * S;
            right = edge;
            memset(len_, 0, sizeof(len_));
            best = 0;
        }
        while (right < a.r) light(pos[right++]);
        int before = best;
        keeping = 1;
        for (int i = a.l; i < (a.r < edge ? a.r : edge); i++) light(pos[i]);
        out[a.id] = best;
        while (saved > 0) {
            saved--;
            len_[saved_at[saved]] = saved_value[saved];
        }
        keeping = 0;
        best = before;
    }
    free(by_year);
    free(pos);
    free(values);
    free(asks);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    static int year[40000], x[40000], y[40000], out[40000];
    for (int i = 0; i < n; i++) scanf("%d", &year[i]);
    for (int i = 0; i < q; i++) scanf("%d %d", &x[i], &y[i]);
    longest_stretches(n, year, q, x, y, out);
    for (int i = 0; i < q; i++) printf("%d\n", out[i]);
    return 0;
}
