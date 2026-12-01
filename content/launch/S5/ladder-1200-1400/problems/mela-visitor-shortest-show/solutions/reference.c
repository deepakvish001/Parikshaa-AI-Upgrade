#include <stdio.h>
#include <stdlib.h>

/* Answer the visitors in order of arrival time. Shows that have started wait in a min-heap keyed by
   length; a show that has already ended is thrown away only when it reaches the top (lazy deletion). */
typedef struct { long long l, r; } Show;
typedef struct { long long len, r; } Item;

static int by_start(const void *a, const void *b) {
    long long x = ((const Show *)a)->l, y = ((const Show *)b)->l;
    return (x > y) - (x < y);
}

static long long *g_times;
static int by_time(const void *a, const void *b) {
    long long x = g_times[*(const int *)a], y = g_times[*(const int *)b];
    return (x > y) - (x < y);
}

static Item *heap;
static int hsize;

static void heap_push(Item it) {
    int i = hsize++;
    heap[i] = it;
    while (i > 0) {
        int p = (i - 1) / 2;
        if (heap[p].len <= heap[i].len) break;
        Item tmp = heap[p]; heap[p] = heap[i]; heap[i] = tmp;
        i = p;
    }
}

static void heap_pop(void) {
    heap[0] = heap[--hsize];
    int i = 0;
    for (;;) {
        int a = 2 * i + 1, b = a + 1, m = i;
        if (a < hsize && heap[a].len < heap[m].len) m = a;
        if (b < hsize && heap[b].len < heap[m].len) m = b;
        if (m == i) break;
        Item tmp = heap[m]; heap[m] = heap[i]; heap[i] = tmp;
        i = m;
    }
}

void shortest_shows(Show *shows, int n, long long *times, int q, long long *ans) {
    qsort(shows, n, sizeof(Show), by_start);
    int *order = malloc(sizeof(int) * q);
    for (int j = 0; j < q; j++) order[j] = j;
    g_times = times;
    qsort(order, q, sizeof(int), by_time);
    heap = malloc(sizeof(Item) * (n > 0 ? n : 1));
    hsize = 0;
    int k = 0;
    for (int x = 0; x < q; x++) {
        int j = order[x];
        long long t = times[j];
        while (k < n && shows[k].l <= t) {
            Item it = {shows[k].r - shows[k].l + 1, shows[k].r};
            heap_push(it);
            k++;
        }
        while (hsize > 0 && heap[0].r < t) heap_pop();
        ans[j] = hsize > 0 ? heap[0].len : -1;
    }
    free(order);
    free(heap);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    Show *shows = malloc(sizeof(Show) * n);
    for (int i = 0; i < n; i++) scanf("%lld %lld", &shows[i].l, &shows[i].r);
    long long *times = malloc(sizeof(long long) * q);
    long long *ans = malloc(sizeof(long long) * q);
    for (int j = 0; j < q; j++) scanf("%lld", &times[j]);
    shortest_shows(shows, n, times, q, ans);
    for (int j = 0; j < q; j++) printf("%lld\n", ans[j]);
    free(shows);
    free(times);
    free(ans);
    return 0;
}
