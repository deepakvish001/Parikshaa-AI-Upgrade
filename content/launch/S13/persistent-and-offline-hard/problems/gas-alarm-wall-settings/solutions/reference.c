#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int level, first, end;
} Part;

typedef struct {
    const int *a, *w;
    int c;
    int *values, *low, *pick, *from;
    long long cost;
} Wall;

static int by_size(const void* x, const void* y) {
    return *(const int*)x - *(const int*)y;
}

/* the final settings of these cells lie in values[lo..hi]; the depth is about 17 */
static void solve(Wall* wall, int lo, int hi, const Part* cells, int many) {
    if (many == 0) return;
    if (lo == hi) {
        for (int k = 0; k < many; k++)
            for (int j = cells[k].first; j < cells[k].end; j++) {
                int at = cells[k].level * wall->c + j;
                wall->cost += (long long)wall->w[at] * abs(wall->a[at] - wall->values[lo]);
            }
        return;
    }
    int mid = (lo + hi) / 2, edge = wall->values[mid], used = 0;
    int *low = wall->low, *pick = wall->pick, *from = wall->from;
    /* low[from[k] + x]: the best of part k and the parts below it when part k cuts at first + x or before */
    for (int k = many - 1; k >= 0; k--) {
        Part p = cells[k];
        const int* a = wall->a + (size_t)p.level * wall->c;
        const int* w = wall->w + (size_t)p.level * wall->c;
        from[k] = used;
        int total = 0, best = 2000000000, at = p.first;
        for (int j = p.first; j <= p.end; j++) {
            int t = total;
            if (k + 1 < many) {
                const Part* u = &cells[k + 1];
                t += low[from[k + 1] + (j < u->end ? j : u->end) - u->first];
            }
            if (t < best) {
                best = t;
                at = j;
            }
            low[used] = best;
            pick[used++] = at;
            if (j < p.end) total += a[j] > edge ? w[j] : -w[j];
        }
    }
    Part* small = (Part*)malloc(many * sizeof(Part));
    Part* large = (Part*)malloc(many * sizeof(Part));
    int cut = wall->c, s = 0, l = 0;
    for (int k = 0; k < many; k++) {
        Part p = cells[k];
        cut = pick[from[k] + (cut < p.end ? cut : p.end) - p.first];
        if (cut > p.first) small[s++] = (Part){p.level, p.first, cut};
        if (cut < p.end) large[l++] = (Part){p.level, cut, p.end};
    }
    solve(wall, lo, mid, small, s);
    solve(wall, mid + 1, hi, large, l);
    free(small);
    free(large);
}

/* a[i * c + j] and w[i * c + j] are the setting and the cost of an alarm. Returns the least total cost. */
long long least_cost(int r, int c, const int* a, const int* w) {
    int n = r * c, distinct = 1;
    Wall wall = {a, w, c, NULL, NULL, NULL, NULL, 0};
    wall.values = (int*)malloc(n * sizeof(int));
    wall.low = (int*)malloc((n + r) * sizeof(int));
    wall.pick = (int*)malloc((n + r) * sizeof(int));
    wall.from = (int*)malloc(r * sizeof(int));
    memcpy(wall.values, a, n * sizeof(int));
    qsort(wall.values, n, sizeof(int), by_size);
    for (int i = 1; i < n; i++)
        if (wall.values[i] != wall.values[distinct - 1]) wall.values[distinct++] = wall.values[i];
    Part* all = (Part*)malloc(r * sizeof(Part));
    for (int i = 0; i < r; i++) all[i] = (Part){i, 0, c};
    solve(&wall, 0, distinct - 1, all, r);
    free(all);
    free(wall.values);
    free(wall.low);
    free(wall.pick);
    free(wall.from);
    return wall.cost;
}

int main(void) {
    int r, c;
    if (scanf("%d %d", &r, &c) != 2) return 0;
    int n = r * c;
    int* a = (int*)malloc(n * sizeof(int));
    int* w = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int i = 0; i < n; i++) scanf("%d", &w[i]);
    printf("%lld\n", least_cost(r, c, a, w));
    free(a);
    free(w);
    return 0;
}
