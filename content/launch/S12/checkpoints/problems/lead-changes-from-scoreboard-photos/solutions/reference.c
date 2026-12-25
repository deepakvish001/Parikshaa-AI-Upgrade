#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* most lead changes from margin d, when the last leader is last (1 or -1), with up and down ballots left */
static long long swings(long long d, int last, long long up, long long down) {
    int other = -last;
    long long need = llabs(d + last);
    long long have = other == 1 ? up : down;
    if (have < need) return 0;
    long long first = (have - need) / 2;
    long long second = (other == 1 ? down : up) / 2;
    return 1 + (second <= first ? 2 * second : 2 * first + 1);
}

typedef struct {
    long long total, a;
} Photo;

static int by_total(const void* s, const void* t) {
    const Photo* u = (const Photo*)s;
    const Photo* v = (const Photo*)t;
    if (u->total != v->total) return u->total < v->total ? -1 : 1;
    return u->a < v->a ? -1 : u->a > v->a;
}

static void relax(long long* next, long long margin, int leader, long long u, long long v, long long c, long long p, long long q) {
    long long k = swings(margin, leader, u, v);
    int end = k % 2 == 0 ? leader : -leader;
    if (p != q) end = p > q ? 1 : -1;
    if (c + k > next[end + 1]) next[end + 1] = c + k;
}

/* a[i], b[i] are the votes in photo i. Returns the most lead changes, or -1. */
long long max_lead_changes(int n, const long long* a, const long long* b) {
    Photo* photos = (Photo*)malloc(n * sizeof(Photo));
    for (int i = 0; i < n; i++) {
        photos[i].total = a[i] + b[i];
        photos[i].a = a[i];
    }
    qsort(photos, n, sizeof(Photo), by_total);
    long long x = 0, y = 0;
    long long best[3] = {-1, 0, -1};
    for (int i = 0; i < n; i++) {
        long long p = photos[i].a, q = photos[i].total - photos[i].a;
        long long up = p - x, down = q - y;
        if (up < 0 || down < 0) {
            free(photos);
            return -1;
        }
        if (up + down == 0) continue;
        long long next[3] = {-1, -1, -1};
        for (int last = -1; last <= 1; last++) {
            long long count = best[last + 1];
            if (count < 0) continue;
            if (last != 0) {
                relax(next, x - y, last, up, down, count, p, q);
            } else {
                if (up > 0) relax(next, 1, 1, up - 1, down, count, p, q);
                if (down > 0) relax(next, -1, -1, up, down - 1, count, p, q);
            }
        }
        for (int j = 0; j < 3; j++) best[j] = next[j];
        x = p;
        y = q;
    }
    free(photos);
    long long top = best[0] > best[1] ? best[0] : best[1];
    return top > best[2] ? top : best[2];
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long* a = (long long*)malloc(n * sizeof(long long));
    long long* b = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld %lld", &a[i], &b[i]);
    printf("%lld\n", max_lead_changes(n, a, b));
    free(a);
    free(b);
    return 0;
}
