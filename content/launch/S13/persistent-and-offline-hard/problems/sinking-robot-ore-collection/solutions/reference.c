#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int t, x, d, v;
} Sample;
#define W 100001
#define NONE (-4000000000000000LL)
static Sample* items;
static long long *gain, *best, top[W + 1], cost;
static int side;

static int by_depth(const void* a, const void* b) {
    const Sample *p = a, *q = b;
    if (p->d != q->d) return p->d < q->d ? -1 : 1;
    return (p->t > q->t) - (p->t < q->t);
}

/* by t + side * x, equal ones by their number */
static int by_line(const void* a, const void* b) {
    int i = *(const int*)a, j = *(const int*)b;
    int p = items[i].t + side * items[i].x, q = items[j].t + side * items[j].x;
    if (p != q) return p < q ? -1 : 1;
    return i < j ? -1 : 1;
}

/* walks to a larger place; the place is x or, for walks to the left, W - x */
static void sweep(const int* line, int size, int mid, int flip) {
    for (int s = 0; s < size; s++) {
        int i = line[s], place = flip ? W - items[i].x : items[i].x;
        if (i < mid) {
            long long value = best[i] + cost * place;
            for (int k = place; k <= W; k += k & -k) {
                if (top[k] < value) top[k] = value;
            }
        } else {
            long long value = NONE;
            for (int k = place; k > 0; k -= k & -k) {
                if (top[k] > value) value = top[k];
            }
            value -= cost * place;
            if (value > gain[i]) gain[i] = value;
        }
    }
    for (int s = 0; s < size; s++) {
        int i = line[s];
        if (i >= mid) continue;
        for (int k = flip ? W - items[i].x : items[i].x; k <= W; k += k & -k) top[k] = NONE;
    }
}

/* the same order, but first all items below mid and then the others */
static int* parted(const int* line, int size, int mid, int half) {
    int* out = malloc(size * sizeof(int));
    int a = 0, b = half;
    for (int s = 0; s < size; s++) {
        if (line[s] < mid) out[a++] = line[s];
        else out[b++] = line[s];
    }
    return out;
}

/* ahead: the items lo..hi-1 by t - x, behind: by t + x */
static void solve(int lo, int hi, const int* ahead, const int* behind) {
    if (hi - lo == 1) {
        best[lo] = gain[lo] + items[lo].v;
        return;
    }
    int mid = (lo + hi) / 2, half = mid - lo, size = hi - lo;
    int *a = parted(ahead, size, mid, half), *b = parted(behind, size, mid, half);
    solve(lo, mid, a, b);
    sweep(ahead, size, mid, 0);
    sweep(behind, size, mid, 1);
    solve(mid, hi, a + half, b + half);
    free(a);
    free(b);
}

/* Returns the largest earning. */
long long best_earning(int c, int n, const Sample* samples) {
    items = malloc(n * sizeof(Sample));
    memcpy(items, samples, n * sizeof(Sample));
    qsort(items, n, sizeof(Sample), by_depth);
    gain = calloc(n, sizeof(long long));
    best = calloc(n, sizeof(long long));
    cost = c;
    for (int k = 0; k <= W; k++) top[k] = NONE;
    int *ahead = malloc(n * sizeof(int)), *behind = malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) ahead[i] = behind[i] = i;
    side = -1;
    qsort(ahead, n, sizeof(int), by_line);
    side = 1;
    qsort(behind, n, sizeof(int), by_line);
    solve(0, n, ahead, behind);
    long long answer = 0;
    for (int i = 0; i < n; i++) {
        if (best[i] > answer) answer = best[i];
    }
    return answer;
}

int main(void) {
    int n, c;
    if (scanf("%d %d", &n, &c) != 2) return 0;
    Sample* samples = malloc(n * sizeof(Sample));
    for (int i = 0; i < n; i++) scanf("%d %d %d %d", &samples[i].t, &samples[i].x, &samples[i].d, &samples[i].v);
    printf("%lld\n", best_earning(c, n, samples));
    return 0;
}
