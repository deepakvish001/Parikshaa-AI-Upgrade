#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long value;
    int i, lo, hi, m;
} Entry;

static long long tail[50000];
static int table[16][50000];
static Entry heap[200005];
static int size;

static void add(const int* a, int c, int i, int lo, int hi) {
    int level = 31 - __builtin_clz((unsigned)(hi - lo + 1));
    int x = table[level][lo], y = table[level][hi - (1 << level) + 1];
    int m = tail[x] >= tail[y] ? x : y;
    Entry e = {a[i] + (long long)c * i + tail[m], i, lo, hi, m};
    int at = size++;
    while (at > 0 && heap[(at - 1) / 2].value < e.value) {
        heap[at] = heap[(at - 1) / 2];
        at = (at - 1) / 2;
    }
    heap[at] = e;
}

static Entry take(void) {
    Entry top = heap[0];
    Entry last = heap[--size];
    int at = 0;
    while (2 * at + 1 < size) {
        int child = 2 * at + 1;
        if (child + 1 < size && heap[child + 1].value > heap[child].value) child++;
        if (heap[child].value <= last.value) break;
        heap[at] = heap[child];
        at = child;
    }
    heap[at] = last;
    return top;
}

/* Return the largest total worth of exactly k different links. */
long long best_links(int n, const int* a, int d, int c, int k) {
    for (int j = 0; j < n; j++) {
        tail[j] = a[j] - (long long)c * j;
        table[0][j] = j;
    }
    for (int level = 1; (1 << level) <= n; level++)
        for (int i = 0; i + (1 << level) <= n; i++) {
            int x = table[level - 1][i], y = table[level - 1][i + (1 << (level - 1))];
            table[level][i] = tail[x] >= tail[y] ? x : y;
        }
    for (int i = 0; i + 1 < n; i++) add(a, c, i, i + 1, i + d < n - 1 ? i + d : n - 1);
    long long total = 0;
    while (k--) {
        Entry e = take();
        total += e.value;
        if (e.lo < e.m) add(a, c, e.i, e.lo, e.m - 1);
        if (e.m < e.hi) add(a, c, e.i, e.m + 1, e.hi);
    }
    return total;
}

int main(void) {
    static int a[50000];
    int n, d, c, k;
    if (scanf("%d %d %d %d", &n, &d, &c, &k) != 4) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%lld\n", best_links(n, a, d, c, k));
    return 0;
}
