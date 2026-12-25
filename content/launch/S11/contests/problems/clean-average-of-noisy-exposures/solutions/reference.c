#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int left, right, count;
    long long sum;
} Node;
static Node t[2000000];
static int used = 0, size = 0;

int add(int old, int lo, int hi, int pos, int value) {
    int id = ++used;
    t[id] = t[old];
    t[id].count++;
    t[id].sum += value;
    if (lo < hi) {
        int mid = (lo + hi) / 2;
        if (pos <= mid) t[id].left = add(t[old].left, lo, mid, pos, value);
        else t[id].right = add(t[old].right, mid + 1, hi, pos, value);
    }
    return id;
}

int kth(int a, int b, int k) {
    int lo = 0, hi = size - 1;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        int here = t[t[b].left].count - t[t[a].left].count;
        if (k < here) {
            a = t[a].left;
            b = t[b].left;
            hi = mid;
        } else {
            k -= here;
            a = t[a].right;
            b = t[b].right;
            lo = mid + 1;
        }
    }
    return lo;
}

void below(int a, int b, int x, int* count, long long* sum) {
    *count = 0;
    *sum = 0;
    if (x >= size) {
        *count = t[b].count - t[a].count;
        *sum = t[b].sum - t[a].sum;
        return;
    }
    int lo = 0, hi = size - 1;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (x <= mid) {
            a = t[a].left;
            b = t[b].left;
            hi = mid;
        } else {
            *count += t[t[b].left].count - t[t[a].left].count;
            *sum += t[t[b].left].sum - t[t[a].left].sum;
            a = t[a].right;
            b = t[b].right;
            lo = mid + 1;
        }
    }
}

int lower(const int* vals, long long x) {
    int lo = 0, hi = size;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (vals[mid] < x) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}

int by_value(const void* a, const void* b) {
    int x = *(const int*)a, y = *(const int*)b;
    return (x > y) - (x < y);
}

/* request i is l[i], r[i], k[i], 1-based. Write its count and sum. */
void clipped_totals(int n, const int* a, int q, const int* l, const int* r, const int* k, int* counts, long long* sums) {
    int* vals = (int*)malloc(n * sizeof(int));
    memcpy(vals, a, n * sizeof(int));
    qsort(vals, n, sizeof(int), by_value);
    size = 0;
    for (int i = 0; i < n; i++)
        if (size == 0 || vals[size - 1] != vals[i]) vals[size++] = vals[i];
    int* root = (int*)calloc(n + 1, sizeof(int));
    for (int i = 0; i < n; i++) root[i + 1] = add(root[i], 0, size - 1, lower(vals, a[i]), a[i]);
    for (int q_i = 0; q_i < q; q_i++) {
        int before = root[l[q_i] - 1], upto = root[r[q_i]];
        int h = (r[q_i] - l[q_i] + 2) / 2;
        long long m = vals[kth(before, upto, h - 1)];
        int low = 0, high = h - 1;
        while (low < high) {
            int mid = (low + high) / 2;
            if (m - vals[kth(before, upto, mid)] <= vals[kth(before, upto, mid + h - 1)] - m) high = mid;
            else low = mid + 1;
        }
        long long d = vals[kth(before, upto, low + h - 1)] - m;
        if (low > 0 && m - vals[kth(before, upto, low - 1)] < d) d = m - vals[kth(before, upto, low - 1)];
        long long reach = k[q_i] * d;
        int c1, c2;
        long long s1, s2;
        below(before, upto, lower(vals, m - reach), &c1, &s1);
        below(before, upto, lower(vals, m + reach + 1), &c2, &s2);
        counts[q_i] = c2 - c1;
        sums[q_i] = s2 - s1;
    }
    free(vals);
    free(root);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    int* l = (int*)malloc(q * sizeof(int));
    int* r = (int*)malloc(q * sizeof(int));
    int* k = (int*)malloc(q * sizeof(int));
    int* counts = (int*)malloc(q * sizeof(int));
    long long* sums = (long long*)malloc(q * sizeof(long long));
    for (int i = 0; i < q; i++) scanf("%d %d %d", &l[i], &r[i], &k[i]);
    clipped_totals(n, a, q, l, r, k, counts, sums);
    for (int i = 0; i < q; i++) printf("%d %lld\n", counts[i], sums[i]);
    return 0;
}
