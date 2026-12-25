#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define LOW (-(1LL << 60))
static int sz;
static long long tp[1 << 18], ad[1 << 18];

static long long bigger(long long x, long long y) {
    return x > y ? x : y;
}

static void pull(int v) {
    for (v >>= 1; v; v >>= 1) tp[v] = bigger(tp[2 * v], tp[2 * v + 1]) + ad[v];
}

static void update(int left, int right, long long delta) {
    if (left >= right) return;
    left += sz;
    right += sz;
    int first = left, fin = right - 1;
    for (; left < right; left >>= 1, right >>= 1) {
        if (left & 1) {
            tp[left] += delta;
            ad[left] += delta;
            left++;
        }
        if (right & 1) {
            --right;
            tp[right] += delta;
            ad[right] += delta;
        }
    }
    pull(first);
    pull(fin);
}

static long long query(int left, int right) {
    left += sz;
    right += sz;
    int x = left, y = right - 1;
    long long head = LOW, tail = LOW;
    while (x) {
        if (left < right) {
            if (left & 1) head = bigger(head, tp[left++]);
            if (right & 1) tail = bigger(tail, tp[--right]);
            left >>= 1;
            right >>= 1;
        }
        x >>= 1;
        y >>= 1;
        head += ad[x];
        tail += ad[y];
    }
    return bigger(head, tail);
}

static int compare_ints(const void* x, const void* y) {
    int a = *(const int*)x, b = *(const int*)y;
    return (a > b) - (a < b);
}

/* Returns the largest score. */
long long best_score(int n, int k, long long p, const int* a) {
    int* keys = malloc(n * sizeof(int));
    int* last = calloc(n, sizeof(int));
    int* before = calloc(n, sizeof(int));
    for (int i = 0; i < n; i++) keys[i] = a[i];
    qsort(keys, n, sizeof(int), compare_ints);
    sz = 1;
    while (sz <= n) sz *= 2;
    for (int i = 0; i < 2 * sz; i++) {
        tp[i] = LOW;
        ad[i] = 0;
    }
    tp[sz] = 0;
    pull(sz);
    long long score = 0;
    for (int i = 1; i <= n; i++) {
        int* found = bsearch(&a[i - 1], keys, n, sizeof(int), compare_ints);
        int v = found - keys;
        int r = last[v];
        int q = before[v];
        update(r, i, 1);
        update(q, r, -1);
        before[v] = r;
        last[v] = i;
        score = query(i - k > 0 ? i - k : 0, i) - p;
        tp[sz + i] = score;
        pull(sz + i);
    }
    free(keys);
    free(last);
    free(before);
    return score;
}

int main(void) {
    int n, k;
    long long p;
    if (scanf("%d %d %lld", &n, &k, &p) != 3) return 0;
    int* a = malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%lld\n", best_score(n, k, p, a));
    free(a);
    return 0;
}
