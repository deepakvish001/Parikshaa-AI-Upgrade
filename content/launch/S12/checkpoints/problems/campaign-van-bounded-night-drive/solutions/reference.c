#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long key, have;
} Point;
/* a min-heap by key; the left side stores negated places */
static void heap_add(Point* h, int* size, long long key, long long have) {
    int i = (*size)++;
    while (i > 0 && h[(i - 1) / 2].key > key) {
        h[i] = h[(i - 1) / 2];
        i = (i - 1) / 2;
    }
    h[i].key = key;
    h[i].have = have;
}
static void heap_drop(Point* h, int* size) {
    Point last = h[--(*size)];
    int i = 0;
    while (2 * i + 1 < *size) {
        int c = 2 * i + 1;
        if (c + 1 < *size && h[c + 1].key < h[c].key) c++;
        if (h[c].key >= last.key) break;
        h[i] = h[c];
        i = c;
    }
    h[i] = last;
}
/* a, w, lo, hi are for days 0..n-1 (lo[0] = hi[0] = 0). Returns the smallest total loss. */
long long least_loss(int n, const long long* a, const long long* w, const long long* lo, const long long* hi) {
    Point* left = (Point*)malloc((8 * (size_t)n + 8) * sizeof(Point));
    Point* right = (Point*)malloc((8 * (size_t)n + 8) * sizeof(Point));
    int nl = 0, nr = 0;
    long long shift_left = 0, shift_right = 0, best = 0;
    for (int i = 0; i < n; i++) {
        shift_left += lo[i];
        shift_right += hi[i];
        long long place = a[i], rest = w[i], moved = 0;
        while (rest && nl && shift_left - left[0].key > place) {
            long long top = shift_left - left[0].key;
            long long take = rest < left[0].have ? rest : left[0].have;
            if (take < left[0].have) left[0].have -= take;
            else heap_drop(left, &nl);
            heap_add(right, &nr, top - shift_right, take);
            best += take * (top - place);
            moved += take;
            rest -= take;
        }
        if (moved) heap_add(left, &nl, shift_left - place, moved);
        if (rest) heap_add(right, &nr, place - shift_right, rest);
        rest = w[i];
        moved = 0;
        while (rest && nr && right[0].key + shift_right < place) {
            long long top = right[0].key + shift_right;
            long long take = rest < right[0].have ? rest : right[0].have;
            if (take < right[0].have) right[0].have -= take;
            else heap_drop(right, &nr);
            heap_add(left, &nl, shift_left - top, take);
            best += take * (place - top);
            moved += take;
            rest -= take;
        }
        if (moved) heap_add(right, &nr, place - shift_right, moved);
        if (rest) heap_add(left, &nl, shift_left - place, rest);
    }
    free(left);
    free(right);
    return best;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long* a = (long long*)calloc(n, sizeof(long long));
    long long* w = (long long*)calloc(n, sizeof(long long));
    long long* lo = (long long*)calloc(n, sizeof(long long));
    long long* hi = (long long*)calloc(n, sizeof(long long));
    for (int i = 0; i < n; i++) {
        scanf("%lld %lld", &a[i], &w[i]);
        if (i) scanf("%lld %lld", &lo[i], &hi[i]);
    }
    printf("%lld\n", least_loss(n, a, w, lo, hi));
    return 0;
}
