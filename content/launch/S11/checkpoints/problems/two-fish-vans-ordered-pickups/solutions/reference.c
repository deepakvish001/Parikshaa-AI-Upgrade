#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define INF 1000000000000000000LL

typedef struct {
    const long long* places;
    long long* left;
    long long* right;
    long long w, extra, best;
    int size;
} Side;

static long long smaller(long long a, long long b) { return a < b ? a : b; }

static void side_init(Side* s, const long long* places, int size, long long w) {
    s->places = places, s->size = size, s->w = w, s->extra = 0, s->best = INF;
    s->left = (long long*)malloc((size + 1) * sizeof(long long));
    s->right = (long long*)malloc((size + 1) * sizeof(long long));
    for (int i = 0; i <= size; i++) s->left[i] = s->right[i] = INF;
}

static void side_put(Side* s, int i, long long value) {
    long long stored = value - s->extra;
    s->best = smaller(s->best, stored);
    for (int at = i + 1; at <= s->size; at += at & -at) s->left[at] = smaller(s->left[at], stored - s->w * s->places[i]);
    for (int at = s->size - i; at <= s->size; at += at & -at) s->right[at] = smaller(s->right[at], stored + s->w * s->places[i]);
}

static long long side_reach(const Side* s, int i) {
    long long low = INF, high = INF, here = s->w * s->places[i];
    for (int at = i + 1; at > 0; at &= at - 1) low = smaller(low, s->left[at]);
    for (int at = s->size - i; at > 0; at &= at - 1) high = smaller(high, s->right[at]);
    return s->extra + smaller(low + here, high - here);
}

static int by_value(const void* a, const void* b) {
    long long x = *(const long long*)a, y = *(const long long*)b;
    return x < y ? -1 : x > y;
}

static int index_of(const long long* places, int size, long long v) {
    int low = 0, high = size - 1;
    while (low < high) {
        int mid = (low + high) / 2;
        if (places[mid] < v) low = mid + 1;
        else high = mid;
    }
    return low;
}

long long cheapest_fuel(long long sa, long long sb, long long p, long long q, const long long* x, int n) {
    long long* all = (long long*)malloc((n + 2) * sizeof(long long));
    for (int i = 0; i < n; i++) all[i] = x[i];
    all[n] = sa;
    all[n + 1] = sb;
    qsort(all, n + 2, sizeof(long long), by_value);
    int size = 0;
    for (int i = 0; i < n + 2; i++)
        if (size == 0 || all[size - 1] != all[i]) all[size++] = all[i];
    Side a_last, b_last;
    side_init(&a_last, all, size, q);
    side_init(&b_last, all, size, p);
    side_put(&a_last, index_of(all, size, sb), p * llabs(x[0] - sa));
    side_put(&b_last, index_of(all, size, sa), q * llabs(x[0] - sb));
    long long prev = x[0];
    for (int i = 1; i < n; i++) {
        long long now = x[i];
        int at = index_of(all, size, now);
        long long to_b = side_reach(&a_last, at), to_a = side_reach(&b_last, at);
        a_last.extra += p * llabs(now - prev);
        b_last.extra += q * llabs(now - prev);
        int back = index_of(all, size, prev);
        side_put(&b_last, back, to_b);
        side_put(&a_last, back, to_a);
        prev = now;
    }
    return smaller(a_last.best + a_last.extra, b_last.best + b_last.extra);
}

int main(void) {
    int n;
    long long sa, sb, p, q;
    if (scanf("%d %lld %lld %lld %lld", &n, &sa, &sb, &p, &q) != 5) return 0;
    long long* x = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld", &x[i]);
    printf("%lld\n", cheapest_fuel(sa, sb, p, q, x, n));
    free(x);
    return 0;
}
