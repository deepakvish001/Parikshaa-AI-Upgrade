#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* x, const void* y) {
    int a = *(const int*)x, b = *(const int*)y;
    return (a > b) - (a < b);
}

struct node { int left, right; long long total; };

/* questions holds q triples l r x. Writes the greatest length for each into out. */
void thread_lengths(int n, int q, const int* spool, const int* questions, long long* out) {
    int* values = malloc(n * sizeof(int));
    memcpy(values, spool, n * sizeof(int));
    qsort(values, n, sizeof(int), by_value);
    int m = 0;
    for (int i = 0; i < n; i++)
        if (i == 0 || values[i] != values[i - 1]) values[m++] = values[i];
    int top = m - 1, used = 1;
    struct node* t = calloc((size_t)n * 18 + 2, sizeof(struct node));
    int* roots = calloc(n + 1, sizeof(int));
    for (int i = 0; i < n; i++) {
        int at = (int*)bsearch(&spool[i], values, m, sizeof(int), by_value) - values;
        int old = roots[i], lo = 0, hi = top;
        roots[i + 1] = used;
        while (1) {
            int now = used++;
            t[now] = t[old];
            t[now].total += spool[i];
            if (lo == hi) break;
            int mid = (lo + hi) / 2;
            if (at <= mid) {
                old = t[now].left;
                t[now].left = used;
                hi = mid;
            } else {
                old = t[now].right;
                t[now].right = used;
                lo = mid + 1;
            }
        }
    }
    for (int i = 0; i < q; i++) {
        int x = questions[3 * i + 2];
        long long length = x;
        while (1) {
            int from = 0, to = m;
            while (from < to) {
                int mid = (from + to) / 2;
                if (values[mid] <= length) from = mid + 1;
                else to = mid;
            }
            int last = from - 1;
            int a = roots[questions[3 * i] - 1], b = roots[questions[3 * i + 1]];
            long long small = 0;
            if (last >= top) {
                small = t[b].total - t[a].total;
            } else if (last >= 0) {
                int lo = 0, hi = top;
                while (lo < hi) {
                    int mid = (lo + hi) / 2;
                    if (last <= mid) {
                        a = t[a].left, b = t[b].left, hi = mid;
                    } else {
                        small += t[t[b].left].total - t[t[a].left].total;
                        a = t[a].right, b = t[b].right, lo = mid + 1;
                    }
                }
                small += t[b].total - t[a].total;
            }
            if (x + small == length) break;
            length = x + small;
        }
        out[i] = length;
    }
    free(values);
    free(t);
    free(roots);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* spool = malloc(n * sizeof(int));
    int* questions = malloc(3 * q * sizeof(int));
    long long* out = calloc(q, sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%d", &spool[i]);
    for (int i = 0; i < 3 * q; i++) scanf("%d", &questions[i]);
    thread_lengths(n, q, spool, questions, out);
    for (int i = 0; i < q; i++) printf("%lld\n", out[i]);
    return 0;
}
