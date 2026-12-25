#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { long long d; int x; } Item;
static Item heap_data[200000];
static int heap_len = 0;
static long long dist[80005];

static void offer(int y, long long d) {
    if (d >= dist[y]) return;
    dist[y] = d;
    int i = heap_len++;
    while (i > 0 && heap_data[(i - 1) / 2].d > d) {
        heap_data[i] = heap_data[(i - 1) / 2];
        i = (i - 1) / 2;
    }
    heap_data[i].d = d;
    heap_data[i].x = y;
}

static Item heap_pop(void) {
    Item top = heap_data[0], last = heap_data[--heap_len];
    int i = 0;
    while (2 * i + 1 < heap_len) {
        int c = 2 * i + 1;
        if (c + 1 < heap_len && heap_data[c + 1].d < heap_data[c].d) c++;
        if (heap_data[c].d >= last.d) break;
        heap_data[i] = heap_data[c];
        i = c;
    }
    heap_data[i] = last;
    return top;
}

typedef struct { int junction, heading, departs, node; } Point;

static int by_circle(const void* a, const void* b) {
    const Point* p = (const Point*)a;
    const Point* q = (const Point*)b;
    if (p->junction != q->junction) return p->junction - q->junction;
    if (p->heading != q->heading) return p->heading - q->heading;
    return p->departs - q->departs;
}

/* road i is road[5*i .. 5*i+4] = u, v, len, a, b. Returns the fewest seconds, or -1. */
long long quickest_cart(int n, int m, const int* road) {
    static Point points[80005];
    static int where[40005], after[80005], turn[80005];
    if (n == 1) return 0;
    int full = 360000, ends = 2 * m, count = 0;
    for (int end = 0; end < ends; end++) {
        const int* r = road + 5 * (end / 2);
        int x = r[end % 2], side = r[3 + end % 2];
        where[end] = x;
        points[count++] = (Point){x, side, 1, end};
        points[count++] = (Point){x, (side + full / 2) % full, 0, ends + end};
    }
    qsort(points, count, sizeof(Point), by_circle);
    for (int first = 0; first < count;) {
        int stop = first;
        while (stop < count && points[stop].junction == points[first].junction) stop++;
        for (int i = first; i < stop; i++) {
            int j = i + 1 < stop ? i + 1 : first;
            after[points[i].node] = points[j].node;
            turn[points[i].node] = (points[j].heading - points[i].heading + full) % full;
        }
        first = stop;
    }
    for (int i = 0; i < 2 * ends; i++) dist[i] = 0x7fffffffffffffffLL;
    for (int i = 0; i < count; i++)
        if (points[i].junction == 1) offer(points[i].node, 0);
    while (heap_len > 0) {
        Item top = heap_pop();
        int x = top.x;
        if (top.d > dist[x]) continue;
        if (x >= ends && where[x - ends] == n) return top.d;
        offer(after[x], top.d + turn[x]);
        if (x < ends) offer(ends + (x ^ 1), top.d + road[5 * (x / 2) + 2]);
    }
    return -1;
}

int main(void) {
    static int road[100001];
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int i = 0; i < 5 * m; i++) scanf("%d", &road[i]);
    printf("%lld\n", quickest_cart(n, m, road));
    return 0;
}
