#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { int left, right, cnt; long long tot; } Node;
static Node t[950000];
static int roots[50005], sorted[50005];
static int by_value(const void* a, const void* b) { int x = *(const int*)a, y = *(const int*)b; return (x > y) - (x < y); }
/* ql[i], qr[i] is plan i. Writes one answer per plan into answers. */
void lightest_anvils(int n, const int* w, int q, const int* ql, const int* qr, long long* answers) {
    memcpy(sorted, w, n * sizeof(int));
    qsort(sorted, n, sizeof(int), by_value);
    int size = 0;
    for (int i = 0; i < n; i++) if (size == 0 || sorted[size - 1] != sorted[i]) sorted[size++] = sorted[i];
    int used = 1;
    for (int i = 0; i < n; i++) {
        int at = 0, end = size;
        while (at < end) { int m = (at + end) / 2; if (sorted[m] < w[i]) at = m + 1; else end = m; }
        int old = roots[i], lo = 0, hi = size - 1;
        roots[i + 1] = used;
        while (1) {
            int self = used++;
            t[self] = t[old];
            t[self].cnt++;
            t[self].tot += w[i];
            if (lo == hi) break;
            int mid = (lo + hi) / 2;
            if (at <= mid) { old = t[self].left; t[self].left = used; hi = mid; }
            else { old = t[self].right; t[self].right = used; lo = mid + 1; }
        }
    }
    for (int p = 0; p < q; p++) {
        int ra = roots[ql[p] - 1], rb = roots[qr[p]];
        long long total = t[rb].tot - t[ra].tot, start = 0, power = 0;
        while (1) {
            int k = 0, high = size;
            while (k < high) { int m = (k + high) / 2; if (sorted[m] <= power) k = m + 1; else high = m; }
            long long got = 0;
            int c = 0, a = ra, b = rb, lo = 0, hi = size - 1;
            while (k > 0) {
                if (k >= hi + 1) { got += t[b].tot - t[a].tot; c += t[b].cnt - t[a].cnt; break; }
                int mid = (lo + hi) / 2;
                if (k <= mid + 1) { a = t[a].left; b = t[b].left; hi = mid; }
                else {
                    got += t[t[b].left].tot - t[t[a].left].tot;
                    c += t[t[b].left].cnt - t[t[a].left].cnt;
                    a = t[a].right; b = t[b].right; lo = mid + 1;
                }
            }
            if (start + got > power) { power = start + got; continue; }
            if (got == total) break;
            int need = c + 1;
            a = ra; b = rb; lo = 0; hi = size - 1;
            while (lo < hi) {
                int mid = (lo + hi) / 2, here = t[t[b].left].cnt - t[t[a].left].cnt;
                if (need <= here) { a = t[a].left; b = t[b].left; hi = mid; }
                else { need -= here; a = t[a].right; b = t[b].right; lo = mid + 1; }
            }
            start += sorted[lo] - power;
            power = sorted[lo];
        }
        answers[p] = start;
    }
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* w = (int*)malloc(n * sizeof(int));
    int* ql = (int*)malloc(q * sizeof(int));
    int* qr = (int*)malloc(q * sizeof(int));
    long long* answers = (long long*)malloc(q * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%d", &w[i]);
    for (int i = 0; i < q; i++) scanf("%d %d", &ql[i], &qr[i]);
    lightest_anvils(n, w, q, ql, qr, answers);
    for (int i = 0; i < q; i++) printf("%lld\n", answers[i]);
    free(w);
    free(ql);
    free(qr);
    free(answers);
    return 0;
}
