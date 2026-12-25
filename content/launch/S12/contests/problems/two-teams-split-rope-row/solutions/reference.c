#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int m_all, groups, top;
static int *root, *size_of, *undo_log, *first_r, *last_r;
static int (*ends)[2];

static void join(int i) {
    int a = ends[i - 1][0], b = ends[i - 1][1];
    while (root[a] != a) a = root[a];
    while (root[b] != b) b = root[b];
    if (a == b) return;
    if (size_of[a] < size_of[b]) {
        int t = a;
        a = b;
        b = t;
    }
    root[b] = a;
    size_of[a] += size_of[b];
    undo_log[top++] = b;
    groups--;
}

static void add(int lo, int hi) {
    for (int i = lo; i <= hi; i++) join(i);
}

static void undo(int mark) {
    while (top > mark) {
        int b = undo_log[--top];
        size_of[root[b]] -= size_of[b];
        root[b] = b;
        groups++;
    }
}

static int smaller(int a, int b) { return a < b ? a : b; }
static int larger(int a, int b) { return a > b ? a : b; }

static void lower_border(int lo, int hi, int rlo, int rhi) {
    if (lo > hi) return;
    int mid = (lo + hi) / 2, start = top;
    add(mid, smaller(hi, rlo) - 1);
    int r = larger(rlo, mid) - 1;
    while (groups > 1 && r < smaller(rhi, m_all)) join(++r);
    first_r[mid] = groups == 1 ? r : m_all + 1;
    undo(start);
    if (lo < mid) add(larger(mid - 1, 1), smaller(hi, rlo) - 1);
    lower_border(lo, mid - 1, rlo, first_r[mid]);
    undo(start);
    if (mid < hi) add(larger(rlo, hi), first_r[mid] - 1);
    lower_border(mid + 1, hi, first_r[mid], rhi);
    undo(start);
}

static void upper_border(int lo, int hi, int rlo, int rhi) {
    if (lo > hi) return;
    int mid = (lo + hi) / 2, start = top;
    add(lo, mid - 1);
    int r = rhi, low = larger(rlo, mid - 1);
    while (groups > 1 && r > low) join(r--);
    last_r[mid] = groups == 1 ? r : mid - 1;
    undo(start);
    if (lo < mid) add(last_r[mid] + 1, rhi);
    upper_border(lo, mid - 1, rlo, last_r[mid]);
    undo(start);
    if (mid < hi) add(lo, mid);
    upper_border(mid + 1, hi, last_r[mid], rhi);
    undo(start);
}

long long count_blocks(int n, int m, int (*ropes)[2]) {
    m_all = m;
    groups = n;
    top = 0;
    ends = ropes;
    root = (int*)malloc((n + 1) * sizeof(int));
    size_of = (int*)malloc((n + 1) * sizeof(int));
    undo_log = (int*)malloc((n + 1) * sizeof(int));
    first_r = (int*)calloc(m + 1, sizeof(int));
    last_r = (int*)calloc(m + 1, sizeof(int));
    for (int i = 0; i <= n; i++) {
        root[i] = i;
        size_of[i] = 1;
    }
    lower_border(1, m, 1, m + 1);
    upper_border(1, m, 0, m);
    long long total = 0;
    for (int l = 1; l <= m; l++) total += larger(0, last_r[l] - larger(first_r[l], l) + 1);
    free(root);
    free(size_of);
    free(undo_log);
    free(first_r);
    free(last_r);
    return total;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int (*ropes)[2] = malloc(m * sizeof(*ropes));
    for (int i = 0; i < m; i++) scanf("%d %d", &ropes[i][0], &ropes[i][1]);
    printf("%lld\n", count_blocks(n, m, ropes));
    free(ropes);
    return 0;
}
