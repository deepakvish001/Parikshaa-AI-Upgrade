#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int *parent, *size_of, *undo_list, *rows_of;
static long long* offset;
static int top;
static long long total;

static int add_line(int i) {
    int a = rows_of[3 * i], b = rows_of[3 * i + 1];
    long long x = 0, y = 0, d = rows_of[3 * i + 2];
    while (parent[a] != a) { x += offset[a]; a = parent[a]; }
    while (parent[b] != b) { y += offset[b]; b = parent[b]; }
    if (a == b) return x - y == d;
    long long gap = d - x + y;
    if (size_of[a] > size_of[b]) {
        int t = a;
        a = b;
        b = t;
        gap = -gap;
    }
    parent[a] = b;
    offset[a] = gap;
    size_of[b] += size_of[a];
    undo_list[top++] = a;
    return 1;
}

static void back(int mark) {
    while (top > mark) {
        int a = undo_list[--top];
        size_of[parent[a]] -= size_of[a];
        parent[a] = a;
        offset[a] = 0;
    }
}

static void solve(int lo, int hi, int first, int last) {
    if (lo > hi) return;
    int mid = (lo + hi) / 2, mark = top;
    int stop = hi + 1 < first ? hi + 1 : first;
    for (int i = mid; i < stop; i++) add_line(i);
    int end = first > mid ? first : mid;
    while (end < last && add_line(end)) end++;
    total += end - mid;
    back(mark);
    for (int i = mid; i < stop; i++) add_line(i);
    solve(lo, mid - 1, first, end);
    back(mark);
    for (int i = first > hi + 1 ? first : hi + 1; i < end; i++) add_line(i);
    solve(mid + 1, hi, end, last);
    back(mark);
}

/* lines holds m triples a b d. Returns the number of stretches that can be true. */
long long count_stretches(int n, int m, int* lines) {
    rows_of = lines;
    parent = malloc((n + 1) * sizeof(int));
    size_of = malloc((n + 1) * sizeof(int));
    undo_list = malloc((n + 1) * sizeof(int));
    offset = calloc(n + 1, sizeof(long long));
    for (int i = 0; i <= n; i++) {
        parent[i] = i;
        size_of[i] = 1;
    }
    top = 0;
    total = 0;
    solve(0, m - 1, 0, m);
    return total;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* lines = malloc(3 * m * sizeof(int));
    for (int i = 0; i < 3 * m; i++) scanf("%d", &lines[i]);
    printf("%lld\n", count_stretches(n, m, lines));
    return 0;
}
