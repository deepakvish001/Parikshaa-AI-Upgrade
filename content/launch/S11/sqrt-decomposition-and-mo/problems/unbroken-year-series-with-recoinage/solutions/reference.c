#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { int l, r, t, id; } Ask;
typedef struct { int pos, from, to; } Swap;
static int have[100002];
static int series, lo_, hi_ = -1, width_;
static int* row;

static int by_order(const void* x, const void* y) {
    const Ask* a = (const Ask*)x;
    const Ask* b = (const Ask*)y;
    if (a->l / width_ != b->l / width_) return a->l - b->l;
    if (a->r / width_ != b->r / width_) return a->r - b->r;
    return (a->r / width_) % 2 ? b->t - a->t : a->t - b->t;
}

static void add(int y) {
    if (have[y]++ == 0) series += 1 - (have[y - 1] > 0) - (have[y + 1] > 0);
}

static void drop(int y) {
    if (--have[y] == 0) series -= 1 - (have[y - 1] > 0) - (have[y + 1] > 0);
}

static void put(int pos, int y) {
    if (pos >= lo_ && pos <= hi_) {
        drop(row[pos]);
        add(y);
    }
    row[pos] = y;
}

/* events[i] is {1, i, x} or {2, l, r}. Writes the answers of type 2 and returns their number. */
int series_counts(int n, const int* year, int q, int events[][3], int* out) {
    Ask* asks = (Ask*)malloc(q * sizeof(Ask));
    Swap* swaps = (Swap*)malloc(q * sizeof(Swap));
    int* now = (int*)malloc(n * sizeof(int));
    row = (int*)malloc(n * sizeof(int));
    memcpy(now, year, n * sizeof(int));
    memcpy(row, year, n * sizeof(int));
    int m = 0, s = 0;
    for (int i = 0; i < q; i++) {
        int* e = events[i];
        if (e[0] == 1) {
            swaps[s].pos = e[1] - 1;
            swaps[s].from = now[e[1] - 1];
            swaps[s].to = e[2];
            now[e[1] - 1] = e[2];
            s++;
        } else {
            asks[m].l = e[1] - 1;
            asks[m].r = e[2] - 1;
            asks[m].t = s;
            asks[m].id = m;
            m++;
        }
    }
    width_ = 1;
    while ((long long)(width_ + 1) * (width_ + 1) * (width_ + 1) <= (long long)n * n) width_++;
    qsort(asks, m, sizeof(Ask), by_order);
    int t = 0;
    for (int i = 0; i < m; i++) {
        Ask a = asks[i];
        while (lo_ > a.l) add(row[--lo_]);
        while (hi_ < a.r) add(row[++hi_]);
        while (lo_ < a.l) drop(row[lo_++]);
        while (hi_ > a.r) drop(row[hi_--]);
        while (t < a.t) {
            put(swaps[t].pos, swaps[t].to);
            t++;
        }
        while (t > a.t) {
            t--;
            put(swaps[t].pos, swaps[t].from);
        }
        out[a.id] = series;
    }
    free(asks);
    free(swaps);
    free(now);
    free(row);
    return m;
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* year = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &year[i]);
    int (*events)[3] = malloc(q * sizeof(*events));
    for (int i = 0; i < q; i++) scanf("%d %d %d", &events[i][0], &events[i][1], &events[i][2]);
    int* out = (int*)malloc(q * sizeof(int));
    int m = series_counts(n, year, q, events, out);
    for (int i = 0; i < m; i++) printf("%d\n", out[i]);
    return 0;
}
