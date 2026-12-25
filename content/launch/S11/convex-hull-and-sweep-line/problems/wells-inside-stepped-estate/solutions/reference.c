#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long a, b, c;
} T;

static int by_two(const void* u, const void* v) {
    const T* x = u;
    const T* y = v;
    if (x->a != y->a) return x->a < y->a ? -1 : 1;
    return (x->b > y->b) - (x->b < y->b);
}

static int touches(const T* walls, int n, long long line, long long v) {
    int lo = 0, hi = n;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (walls[mid].a < line || (walls[mid].a == line && walls[mid].b <= v)) lo = mid + 1;
        else hi = mid;
    }
    return lo > 0 && walls[lo - 1].a == line && v <= walls[lo - 1].c;
}

static int up_to(const long long* values, int size, long long v) {
    int lo = 0, hi = size;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (values[mid] <= v) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}

void place_wells(int n, const long long* xs, const long long* ys, int q, const long long* wx, const long long* wy, int* result) {
    int half = n / 2;
    T* across = malloc(half * sizeof(T));
    T* along = malloc(half * sizeof(T));
    T* events = malloc(n * sizeof(T));
    T* order = malloc(q * sizeof(T));
    int a = 0, b = 0;
    for (int i = 0; i < n; i++) {
        int p = (i + n - 1) % n;
        if (ys[p] == ys[i]) {
            long long lo = xs[p] < xs[i] ? xs[p] : xs[i];
            long long hi = xs[p] < xs[i] ? xs[i] : xs[p];
            across[a] = (T){ys[i], lo, hi};
            events[2 * a] = (T){lo, ys[i], 1};
            events[2 * a + 1] = (T){hi, ys[i], -1};
            a++;
        } else {
            long long lo = ys[p] < ys[i] ? ys[p] : ys[i];
            long long hi = ys[p] < ys[i] ? ys[i] : ys[p];
            along[b++] = (T){xs[i], lo, hi};
        }
    }
    qsort(across, half, sizeof(T), by_two);
    qsort(along, half, sizeof(T), by_two);
    qsort(events, n, sizeof(T), by_two);
    long long* levels = malloc(half * sizeof(long long));
    int size = 0;
    for (int i = 0; i < half; i++)
        if (size == 0 || levels[size - 1] != across[i].a) levels[size++] = across[i].a;
    for (int k = 0; k < q; k++) order[k] = (T){wx[k], k, 0};
    qsort(order, q, sizeof(T), by_two);
    int* tree = calloc(size + 1, sizeof(int));
    int total = 0, done = 0;
    for (int k = 0; k < q; k++) {
        int w = (int)order[k].b;
        long long x = wx[w], y = wy[w];
        while (done < n && events[done].a <= x) {
            int sign = (int)events[done].c;
            total += sign;
            for (int at = up_to(levels, size, events[done].b); at <= size; at += at & -at) tree[at] += sign;
            done++;
        }
        if (touches(across, half, y, x) || touches(along, half, x, y)) {
            result[w] = 1;
            continue;
        }
        int below = 0;
        for (int at = up_to(levels, size, y); at > 0; at -= at & -at) below += tree[at];
        result[w] = (total - below) % 2 ? 2 : 0;
    }
    free(across);
    free(along);
    free(events);
    free(order);
    free(levels);
    free(tree);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    long long* xs = malloc(n * sizeof(long long));
    long long* ys = malloc(n * sizeof(long long));
    long long* wx = malloc(q * sizeof(long long));
    long long* wy = malloc(q * sizeof(long long));
    int* result = malloc(q * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%lld %lld", &xs[i], &ys[i]);
    for (int i = 0; i < q; i++) scanf("%lld %lld", &wx[i], &wy[i]);
    place_wells(n, xs, ys, q, wx, wy, result);
    const char* words[] = {"OUT", "ON", "IN"};
    for (int i = 0; i < q; i++) puts(words[result[i]]);
    return 0;
}
