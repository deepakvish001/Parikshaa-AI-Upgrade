#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* a kink is stored as position * 2^18 + weight */
#define UNIT 262144LL

static long long *fall, *rise;
static int fall_size = 0, rise_size = 0;
static long long dl = 0, dr = 0; /* real position = dl - stored on the left, dr + stored on the right */

static void heap_push(long long* heap, int* size, long long x) {
    int i = (*size)++;
    while (i > 0 && heap[(i - 1) / 2] > x) {
        heap[i] = heap[(i - 1) / 2];
        i = (i - 1) / 2;
    }
    heap[i] = x;
}

static long long heap_pop(long long* heap, int* size) {
    long long top = heap[0], x = heap[--(*size)];
    int i = 0;
    while (2 * i + 1 < *size) {
        int j = 2 * i + 1;
        if (j + 1 < *size && heap[j + 1] < heap[j]) j++;
        if (heap[j] >= x) break;
        heap[i] = heap[j];
        i = j;
    }
    heap[i] = x;
    return top;
}

static long long weight_of(long long code) {
    return ((code % UNIT) + UNIT) % UNIT;
}

static long long place_of(long long code) {
    return (code - weight_of(code)) / UNIT;
}

static void add_kink(long long* heap, int* size, long long position, long long weight) {
    if (weight > 0) heap_push(heap, size, position * UNIT + weight);
}

static void take_one(long long* heap, int* size) {
    if (weight_of(heap[0]) == 1) heap_pop(heap, size);
    else heap[0]--;
}

/* The wind pushes the two arms into each other. Return the new least value. */
static long long meet(long long w, long long least) {
    long long lv = least, rv = least, ls = 0, rs = 0;
    long long lp = dl - place_of(fall[0]), rp = dr + place_of(rise[0]);
    while (1) {
        int has_l = fall_size > 0, has_r = rise_size > 0;
        long long p = has_l ? dl - place_of(fall[0]) : 0;
        long long r = has_r ? dr + place_of(rise[0]) : 0;
        long long fp = lv + ls * (lp - p), fr = rv + rs * (r - rp);
        int close = has_l && has_r && r - p < 2 * w;
        if (has_l && (fp <= rv + rs * (p + 2 * w - rp) || (close && fp <= fr))) {
            ls += weight_of(heap_pop(fall, &fall_size));
            lv = fp;
            lp = p;
        } else if (has_r && (close || fr <= lv + ls * (lp - r + 2 * w))) {
            rs += weight_of(heap_pop(rise, &rise_size));
            rv = fr;
            rp = r;
        } else {
            break;
        }
    }
    long long up = lv - rv + ls * (lp + w) + rs * (rp - w), down = ls + rs;
    long long c = up / down;
    if (up % down < 0) c--;
    long long low = lv + ls * (lp + w - c);
    long long high = rv + rs * (c + 1 + w - rp);
    long long mid = high - low;
    long long new_l = dl + w, new_r = dr - w;
    if (mid >= 0) {
        add_kink(fall, &fall_size, new_l - c, ls);
        add_kink(rise, &rise_size, c - new_r, mid);
        add_kink(rise, &rise_size, c + 1 - new_r, rs - mid);
        return low;
    }
    add_kink(fall, &fall_size, new_l - c, ls + mid);
    add_kink(fall, &fall_size, new_l - c - 1, -mid);
    add_kink(rise, &rise_size, c + 1 - new_r, rs);
    return high;
}

/* How many of the first `size` positions are smaller than x. */
static int smaller(const long long* position, int size, long long x) {
    int lo = 0, hi = size;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (position[mid] < x) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}

/* Write the best sure total for every start into answer. */
void boat_costs(int n, const int* m, const int* d, const int* a, int q, const int* starts, long long* answer) {
    fall = (long long*)malloc((4 * n + 8) * sizeof(long long));
    rise = (long long*)malloc((4 * n + 8) * sizeof(long long));
    long long least = 0;
    for (int i = n - 1; i >= 0; i--) {
        long long x = a[i];
        long long p = fall_size ? dl - place_of(fall[0]) : x;
        long long r = rise_size ? dr + place_of(rise[0]) : x;
        if (p > x) {
            least += p - x;
            take_one(fall, &fall_size);
            add_kink(rise, &rise_size, p - dr, 1);
            add_kink(fall, &fall_size, dl - x, 2);
        } else if (r < x) {
            least += x - r;
            take_one(rise, &rise_size);
            add_kink(fall, &fall_size, dl - r, 1);
            add_kink(rise, &rise_size, x - dr, 2);
        } else {
            add_kink(fall, &fall_size, dl - x, 1);
            add_kink(rise, &rise_size, x - dr, 1);
        }
        long long gap = dr + place_of(rise[0]) - (dl - place_of(fall[0]));
        if (gap < 2LL * d[i]) least = meet(d[i], least);
        dl += d[i] - m[i];
        dr += m[i] - d[i];
    }
    int ln = fall_size, rn = rise_size;
    long long* lpos = (long long*)malloc((ln + 1) * sizeof(long long));
    long long* lw = (long long*)calloc(ln + 1, sizeof(long long));
    long long* lt = (long long*)calloc(ln + 1, sizeof(long long));
    long long* rpos = (long long*)malloc((rn + 1) * sizeof(long long));
    long long* rw = (long long*)calloc(rn + 1, sizeof(long long));
    long long* rt = (long long*)calloc(rn + 1, sizeof(long long));
    for (int i = 0; i < ln; i++) {
        long long code = heap_pop(fall, &fall_size), p = dl - place_of(code);
        lpos[i] = -p;
        lw[i + 1] = lw[i] + weight_of(code);
        lt[i + 1] = lt[i] + weight_of(code) * p;
    }
    for (int i = 0; i < rn; i++) {
        long long code = heap_pop(rise, &rise_size), p = dr + place_of(code);
        rpos[i] = p;
        rw[i + 1] = rw[i] + weight_of(code);
        rt[i + 1] = rt[i] + weight_of(code) * p;
    }
    for (int k = 0; k < q; k++) {
        long long s = starts[k];
        int i = smaller(lpos, ln, -s), j = smaller(rpos, rn, s);
        answer[k] = least + lt[i] - lw[i] * s + rw[j] * s - rt[j];
    }
    free(fall);
    free(rise);
    free(lpos);
    free(lw);
    free(lt);
    free(rpos);
    free(rw);
    free(rt);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* m = (int*)malloc(n * sizeof(int));
    int* d = (int*)malloc(n * sizeof(int));
    int* a = (int*)malloc(n * sizeof(int));
    int* starts = (int*)malloc(q * sizeof(int));
    long long* answer = (long long*)malloc(q * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%d %d %d", &m[i], &d[i], &a[i]);
    for (int j = 0; j < q; j++) scanf("%d", &starts[j]);
    boat_costs(n, m, d, a, q, starts, answer);
    for (int j = 0; j < q; j++) printf("%lld\n", answer[j]);
    free(m);
    free(d);
    free(a);
    free(starts);
    free(answer);
    return 0;
}
