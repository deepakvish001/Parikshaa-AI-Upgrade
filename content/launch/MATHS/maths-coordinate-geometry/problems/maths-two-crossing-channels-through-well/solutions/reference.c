#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { long long a, b; } Line;

static Line line_of(long long dx, long long dy) {
    long long a = llabs(dx), b = llabs(dy);
    while (b) {
        long long t = a % b;
        a = b;
        b = t;
    }
    dx /= a;
    dy /= a;
    if (dx < 0 || (dx == 0 && dy < 0)) {
        dx = -dx;
        dy = -dy;
    }
    Line r = {dx, dy};
    return r;
}

static int by_line(const void* p, const void* q) {
    const Line* s = (const Line*)p;
    const Line* t = (const Line*)q;
    if (s->a != t->a) return s->a < t->a ? -1 : 1;
    return (s->b > t->b) - (s->b < t->b);
}

static int first_not_below(const Line* v, int n, Line key) {
    int lo = 0, hi = n;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (by_line(&v[mid], &key) < 0) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}

int most_trees(int n, long long wx, long long wy, const long long* x, const long long* y) {
    Line* v = (Line*)malloc(n * sizeof(Line));
    for (int i = 0; i < n; i++) v[i] = line_of(x[i] - wx, y[i] - wy);
    qsort(v, n, sizeof(Line), by_line);
    int best = 0;
    for (int i = 0, j = 0; i < n; i = j) {
        while (j < n && by_line(&v[i], &v[j]) == 0) j++;
        Line other = line_of(-v[i].b, v[i].a);
        int k = first_not_below(v, n, other), c = 0;
        while (k + c < n && by_line(&v[k + c], &other) == 0) c++;
        if (j - i + c > best) best = j - i + c;
    }
    free(v);
    return best;
}

int main(void) {
    int n;
    long long wx, wy;
    if (scanf("%d %lld %lld", &n, &wx, &wy) != 3) return 0;
    long long* x = (long long*)malloc(n * sizeof(long long));
    long long* y = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld %lld", &x[i], &y[i]);
    printf("%d\n", most_trees(n, wx, wy, x, y));
    free(x);
    free(y);
    return 0;
}
