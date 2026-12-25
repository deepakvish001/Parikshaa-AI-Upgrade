#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long x, y;
    int id;
} Plant;

static int compare(long long ax, long long ay, long long bx, long long by) {
    int ha = ay > 0 || (ay == 0 && ax > 0) ? 0 : 1;
    int hb = by > 0 || (by == 0 && bx > 0) ? 0 : 1;
    if (ha != hb) return ha - hb;
    __int128 c = (__int128)ax * by - (__int128)ay * bx;
    return (c < 0) - (c > 0);
}

static int by_angle(const void* p, const void* q) {
    const Plant* a = (const Plant*)p;
    const Plant* b = (const Plant*)q;
    int c = compare(a->x, a->y, b->x, b->y);
    return c != 0 ? c : a->id - b->id;
}

/* Plant i + 1 is at (x[i], y[i]). Returns the number of the best first plant. */
int best_flower(int n, int k, const long long* x, const long long* y) {
    Plant* s = (Plant*)malloc(n * sizeof(Plant));
    for (int i = 0; i < n; i++) {
        s[i].x = x[i];
        s[i].y = y[i];
        s[i].id = i + 1;
    }
    qsort(s, n, sizeof(Plant), by_angle);
    long long bd = 0, bc = 0;
    int answer = 0;
    for (int p = 0; p < n; p++) {
        if (p > 0 && compare(s[p - 1].x, s[p - 1].y, s[p].x, s[p].y) == 0) continue;
        Plant a = s[p], b = s[(p + k - 1) % n];
        long long d = a.x * b.x + a.y * b.y, c = a.x * b.y - a.y * b.x;
        int way = answer == 0 ? -1 : compare(d, c, bd, bc);
        if (way < 0 || (way == 0 && a.id < answer)) {
            bd = d;
            bc = c;
            answer = a.id;
        }
    }
    free(s);
    return answer;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    long long* x = (long long*)malloc(n * sizeof(long long));
    long long* y = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld %lld", &x[i], &y[i]);
    printf("%d\n", best_flower(n, k, x, y));
    free(x);
    free(y);
    return 0;
}
