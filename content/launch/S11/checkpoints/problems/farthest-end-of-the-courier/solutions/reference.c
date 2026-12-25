#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long x, y;
} P;

static int by_place(const void* a, const void* b) {
    const P *p = a, *q = b;
    if (p->x != q->x) return p->x < q->x ? -1 : 1;
    return (p->y > q->y) - (p->y < q->y);
}

static int later_(const P* e) {
    return e->x < 0 || (e->x == 0 && e->y < 0);
}

static int by_angle(const void* a, const void* b) {
    const P *p = a, *q = b;
    if (later_(p) != later_(q)) return later_(p) - later_(q);
    long long cross = p->x * q->y - p->y * q->x;
    return (cross < 0) - (cross > 0);
}

static long long turn_(P a, P b, P c) {
    return (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x);
}

static int half_(const P* points, int c, int reverse, P* out) {
    int size = 0;
    for (int i = 0; i < c; i++) {
        P p = points[reverse ? c - 1 - i : i];
        while (size > 1 && turn_(out[size - 2], out[size - 1], p) <= 0) size--;
        out[size++] = p;
    }
    return size - 1;
}

/* moves holds all the moves as pairs dx, dy, letter after letter; sizes[i] is the number of moves of letter i.
   Returns the largest x*x + y*y over one move from each letter. */
long long farthest_square(int g, const int* sizes, const int* moves) {
    static P points[100005], hull[200010], edges[200010];
    long long px = 0, py = 0;
    int count_ = 0, at = 0;
    for (int i = 0; i < g; i++) {
        int c = sizes[i];
        for (int j = 0; j < c; j++, at++) {
            points[j].x = moves[2 * at];
            points[j].y = moves[2 * at + 1];
        }
        qsort(points, c, sizeof(P), by_place);
        px += points[0].x;
        py += points[0].y;
        if (points[0].x == points[c - 1].x && points[0].y == points[c - 1].y) continue;
        int size = half_(points, c, 0, hull);
        size += half_(points, c, 1, hull + size);
        for (int j = 0; j < size; j++) {
            P next_ = hull[(j + 1) % size];
            edges[count_].x = next_.x - hull[j].x;
            edges[count_].y = next_.y - hull[j].y;
            count_++;
        }
    }
    qsort(edges, count_, sizeof(P), by_angle);
    long long best = px * px + py * py;
    for (int i = 0; i < count_; i++) {
        px += edges[i].x;
        py += edges[i].y;
        if (px * px + py * py > best) best = px * px + py * py;
    }
    return best;
}

int main(void) {
    static int sizes[100005], moves[200010];
    int g, at = 0;
    if (scanf("%d", &g) != 1) return 0;
    for (int i = 0; i < g; i++) {
        scanf("%d", &sizes[i]);
        for (int j = 0; j < sizes[i]; j++, at++) scanf("%d %d", &moves[2 * at], &moves[2 * at + 1]);
    }
    printf("%lld\n", farthest_square(g, sizes, moves));
    return 0;
}
