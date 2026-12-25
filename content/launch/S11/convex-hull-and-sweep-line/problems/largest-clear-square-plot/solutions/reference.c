#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long x, y;
} P;

static int by_xy(const void* u, const void* v) {
    const P* a = u;
    const P* b = v;
    if (a->x != b->x) return a->x < b->x ? -1 : 1;
    return (a->y > b->y) - (a->y < b->y);
}

static int first_at_least(const long long* a, int lo, int hi, long long v) {
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (a[mid] < v) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}

static int fits(long long w, long long h, const P* posts, int n, long long s, long long* inside) {
    int size = 2, left = 0, right = 0;
    inside[0] = 0;
    inside[1] = h;
    int big = h >= s;
    for (int k = -1; k < n; k++) {
        long long a = k < 0 ? 0 : posts[k].x;
        if (k >= 0 && a > w - s) break;
        while (right < n && posts[right].x < a + s) {
            long long y = posts[right].y;
            int at = first_at_least(inside, 0, size, y);
            long long above = inside[at], below = at == 0 ? 0 : inside[at - 1];
            big += (y - below >= s) + (above - y >= s) - (above - below >= s);
            memmove(inside + at + 1, inside + at, (size - at) * sizeof(long long));
            inside[at] = y;
            size++;
            right++;
        }
        while (left < right && posts[left].x <= a) {
            long long y = posts[left].y;
            int at = first_at_least(inside, 1, size, y);
            long long below = inside[at - 1], above = inside[at + 1];
            big += (above - below >= s) - (y - below >= s) - (above - y >= s);
            memmove(inside + at, inside + at + 1, (size - at - 1) * sizeof(long long));
            size--;
            left++;
        }
        if (big) return 1;
    }
    return 0;
}

long long largest_square(long long w, long long h, int n, const long long* xs, const long long* ys) {
    P* posts = malloc((n + 1) * sizeof(P));
    long long* inside = malloc((n + 2) * sizeof(long long));
    for (int i = 0; i < n; i++) posts[i] = (P){xs[i], ys[i]};
    qsort(posts, n, sizeof(P), by_xy);
    long long low = 1, high = w < h ? w : h;
    while (low < high) {
        long long mid = (low + high + 1) / 2;
        if (fits(w, h, posts, n, mid, inside)) low = mid;
        else high = mid - 1;
    }
    free(posts);
    free(inside);
    return low;
}

int main(void) {
    long long w, h;
    int n;
    if (scanf("%lld %lld %d", &w, &h, &n) != 3) return 0;
    long long* xs = malloc((n + 1) * sizeof(long long));
    long long* ys = malloc((n + 1) * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld %lld", &xs[i], &ys[i]);
    printf("%lld\n", largest_square(w, h, n, xs, ys));
    return 0;
}
