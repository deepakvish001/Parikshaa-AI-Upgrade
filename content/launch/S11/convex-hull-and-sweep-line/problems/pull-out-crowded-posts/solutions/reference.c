#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long x, y;
    int id;
} P;

static long long best_d;
static int first_post, second_post;

static int by_xy(const void* u, const void* v) {
    const P* a = u;
    const P* b = v;
    if (a->x != b->x) return a->x < b->x ? -1 : 1;
    return (a->y > b->y) - (a->y < b->y);
}

static void closest_in(P* p, int lo, int hi, P* tmp) {
    if (hi - lo < 2) return;
    int mid = (lo + hi) / 2;
    long long line = p[mid].x;
    closest_in(p, lo, mid, tmp);
    closest_in(p, mid, hi, tmp);
    int a = lo, b = mid;
    for (int t = lo; t < hi; t++) tmp[t] = b >= hi || (a < mid && p[a].y <= p[b].y) ? p[a++] : p[b++];
    memcpy(p + lo, tmp + lo, (hi - lo) * sizeof(P));
    int m = lo;
    for (int i = lo; i < hi; i++) {
        long long dx = p[i].x - line;
        if (dx * dx >= best_d) continue;
        for (int j = m - 1; j >= lo; j--) {
            long long ex = p[i].x - tmp[j].x, ey = p[i].y - tmp[j].y;
            if (ey * ey >= best_d) break;
            if (ex * ex + ey * ey < best_d) {
                best_d = ex * ex + ey * ey;
                first_post = p[i].id;
                second_post = tmp[j].id;
            }
        }
        tmp[m++] = p[i];
    }
}

static long long solve_gap(const P* order, int n, char* removed, int k) {
    P* alive = malloc(n * sizeof(P));
    P* tmp = malloc(n * sizeof(P));
    int m = 0;
    for (int i = 0; i < n; i++)
        if (!removed[order[i].id]) alive[m++] = order[i];
    best_d = 4000000000000000000LL;
    closest_in(alive, 0, m, tmp);
    long long result = best_d;
    free(alive);
    free(tmp);
    if (k > 0) {
        int pair[2] = {first_post, second_post};
        for (int t = 0; t < 2; t++) {
            removed[pair[t]] = 1;
            long long other = solve_gap(order, n, removed, k - 1);
            if (other > result) result = other;
            removed[pair[t]] = 0;
        }
    }
    return result;
}

long long widest_gap(int n, const long long* xs, const long long* ys, int k) {
    P* order = malloc(n * sizeof(P));
    char* removed = calloc(n, 1);
    for (int i = 0; i < n; i++) order[i] = (P){xs[i], ys[i], i};
    qsort(order, n, sizeof(P), by_xy);
    long long result = solve_gap(order, n, removed, k);
    free(order);
    free(removed);
    return result;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    long long* xs = malloc(n * sizeof(long long));
    long long* ys = malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld %lld", &xs[i], &ys[i]);
    printf("%lld\n", widest_gap(n, xs, ys, k));
    return 0;
}
