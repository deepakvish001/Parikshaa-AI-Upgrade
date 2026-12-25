#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { long long first, last, gap; } Span;
static Span join_span(Span a, Span b) {
    if (a.first < 0) return b;
    if (b.first < 0) return a;
    long long g = b.first - a.last;
    if (a.gap > g) g = a.gap;
    if (b.gap > g) g = b.gap;
    Span s = {a.first, b.last, g};
    return s;
}
static int up(const void* x, const void* y) {
    int a = *(const int*)x, b = *(const int*)y;
    return (a > b) - (a < b);
}
static int below(const int* a, int n, long long v) {
    int lo = 0, hi = n;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (a[mid] < v) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}

/* who has q triples l, r, g. Writes the day of every request (or -1) into out. */
void cover_days(int m, const int* p, int q, const long long* who, int* out) {
    int size = 1;
    while (size < m) size *= 2;
    int* spots = (int*)malloc(m * sizeof(int));
    for (int i = 0; i < m; i++) spots[i] = p[i];
    qsort(spots, m, sizeof(int), up);
    int* head = (int*)malloc((m + 1) * sizeof(int));
    int* next = (int*)malloc(q * sizeof(int));
    int* hi = (int*)malloc(q * sizeof(int));
    Span* tree = (Span*)malloc(2 * size * sizeof(Span));
    Span none = {-1, -1, 0};
    for (int j = 0; j < q; j++) {
        out[j] = 1;
        hi[j] = m + 1;
    }
    while (1) {
        int active = 0;
        for (int d = 0; d <= m; d++) head[d] = -1;
        for (int j = 0; j < q; j++)
            if (out[j] < hi[j]) {
                int mid = (out[j] + hi[j]) / 2;
                next[j] = head[mid];
                head[mid] = j;
                active = 1;
            }
        if (!active) break;
        for (int k = 0; k < 2 * size; k++) tree[k] = none;
        for (int day = 1; day <= m; day++) {
            int k = size + below(spots, m, p[day - 1]);
            Span one = {p[day - 1], p[day - 1], 0};
            tree[k] = one;
            for (k /= 2; k; k /= 2) tree[k] = join_span(tree[2 * k], tree[2 * k + 1]);
            for (int j = head[day]; j >= 0; j = next[j]) {
                long long l = who[3 * j], r = who[3 * j + 1], g = who[3 * j + 2];
                Span left = none, right = none;
                for (int a = below(spots, m, l) + size, b = below(spots, m, r + 1) + size; a < b; a /= 2, b /= 2) {
                    if (a & 1) left = join_span(left, tree[a++]);
                    if (b & 1) right = join_span(tree[--b], right);
                }
                Span all = join_span(left, right);
                if (all.first >= 0 && all.first - l <= g && r - all.last <= g && all.gap <= 2 * g) hi[j] = day;
                else out[j] = day + 1;
            }
        }
    }
    for (int j = 0; j < q; j++)
        if (out[j] > m) out[j] = -1;
    free(spots);
    free(head);
    free(next);
    free(hi);
    free(tree);
}

int main(void) {
    int m, q;
    if (scanf("%d %d", &m, &q) != 2) return 0;
    int* p = (int*)malloc(m * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d", &p[i]);
    long long* who = (long long*)malloc(3 * q * sizeof(long long));
    for (int i = 0; i < 3 * q; i++) scanf("%lld", &who[i]);
    int* out = (int*)malloc(q * sizeof(int));
    cover_days(m, p, q, who, out);
    for (int j = 0; j < q; j++) printf("%d\n", out[j]);
    return 0;
}
