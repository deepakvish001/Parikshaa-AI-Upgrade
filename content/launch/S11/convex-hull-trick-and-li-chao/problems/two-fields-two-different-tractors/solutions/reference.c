#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { long long m, c; int id; } Line;

static int steeper_first(const void* x, const void* y) {
    const Line* p = x;
    const Line* r = y;
    if (p->m != r->m) return p->m > r->m ? -1 : 1;
    if (p->c != r->c) return p->c < r->c ? -1 : 1;
    return 0;
}

static int hull_of(Line* lines, int n, Line* kept, Line* left, int* left_size) {
    int size = 0;
    qsort(lines, n, sizeof(Line), steeper_first);
    for (int i = 0; i < n; i++) {
        Line line = lines[i];
        if (size > 0 && kept[size - 1].m == line.m) {
            left[(*left_size)++] = line;
            continue;
        }
        while (size >= 2) {
            Line first = kept[size - 2], last = kept[size - 1];
            if ((__int128)(line.c - first.c) * (first.m - last.m) > (__int128)(last.c - first.c) * (first.m - line.m)) break;
            left[(*left_size)++] = last;
            size--;
        }
        kept[size++] = line;
    }
    return size;
}

static int lowest(const Line* hull, int size, long long x) {
    int lo = 0, hi = size - 1;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (hull[mid + 1].m * x + hull[mid + 1].c < hull[mid].m * x + hull[mid].c) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}

static void two(const Line* hull, int size, const Line* second, int more, long long x, long long* first, int* who, long long* other) {
    int k = lowest(hull, size, x);
    *first = hull[k].m * x + hull[k].c;
    *who = hull[k].id;
    *other = (long long)4e18;
    if (k > 0 && hull[k - 1].m * x + hull[k - 1].c < *other) *other = hull[k - 1].m * x + hull[k - 1].c;
    if (k + 1 < size && hull[k + 1].m * x + hull[k + 1].c < *other) *other = hull[k + 1].m * x + hull[k + 1].c;
    if (more > 0) {
        Line line = second[lowest(second, more, x)];
        if (line.m * x + line.c < *other) *other = line.m * x + line.c;
    }
}

/* Write the q smallest totals into out. */
void two_fields(int n, int q, const long long* fee, const long long* rate, const long long* a, const long long* b, long long* out) {
    Line* lines = malloc(n * sizeof(Line));
    Line* hull = malloc(n * sizeof(Line));
    Line* rest = malloc(n * sizeof(Line));
    Line* second = malloc(n * sizeof(Line));
    Line* dropped = malloc(n * sizeof(Line));
    int rest_size = 0, dropped_size = 0;
    for (int i = 0; i < n; i++) {
        lines[i].m = rate[i];
        lines[i].c = fee[i];
        lines[i].id = i;
    }
    int size = hull_of(lines, n, hull, rest, &rest_size);
    int more = hull_of(rest, rest_size, second, dropped, &dropped_size);
    for (int i = 0; i < q; i++) {
        long long first_a, next_a, first_b, next_b;
        int who_a, who_b;
        two(hull, size, second, more, a[i], &first_a, &who_a, &next_a);
        two(hull, size, second, more, b[i], &first_b, &who_b, &next_b);
        if (who_a != who_b) out[i] = first_a + first_b;
        else out[i] = first_a + next_b < next_a + first_b ? first_a + next_b : next_a + first_b;
    }
    free(lines);
    free(hull);
    free(rest);
    free(second);
    free(dropped);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    long long* fee = malloc(n * sizeof(long long));
    long long* rate = malloc(n * sizeof(long long));
    long long* a = malloc(q * sizeof(long long));
    long long* b = malloc(q * sizeof(long long));
    long long* out = malloc(q * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld %lld", &fee[i], &rate[i]);
    for (int i = 0; i < q; i++) scanf("%lld %lld", &a[i], &b[i]);
    two_fields(n, q, fee, rate, a, b, out);
    for (int i = 0; i < q; i++) printf("%lld\n", out[i]);
    free(fee);
    free(rate);
    free(a);
    free(b);
    free(out);
    return 0;
}
