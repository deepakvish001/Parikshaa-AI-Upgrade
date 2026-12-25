#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { int x, q; } Bay;
typedef struct { int l, r, s; } Crane;

static int bay_order(const void* a, const void* b) {
    return ((const Bay*)a)->x - ((const Bay*)b)->x;
}
static int crane_order(const void* a, const void* b) {
    return ((const Crane*)a)->l - ((const Crane*)b)->l;
}
static int heap_r[20005];
static long long heap_cap[20005];
static int heap_size;
static void heap_swap(int a, int b) {
    int r = heap_r[a];
    long long c = heap_cap[a];
    heap_r[a] = heap_r[b];
    heap_cap[a] = heap_cap[b];
    heap_r[b] = r;
    heap_cap[b] = c;
}
static void heap_push(int r, long long cap) {
    int i = heap_size++;
    heap_r[i] = r;
    heap_cap[i] = cap;
    while (i && heap_r[(i - 1) / 2] > heap_r[i]) {
        heap_swap(i, (i - 1) / 2);
        i = (i - 1) / 2;
    }
}
static void heap_pop(void) {
    heap_swap(0, --heap_size);
    int i = 0;
    while (2 * i + 1 < heap_size) {
        int c = 2 * i + 1;
        if (c + 1 < heap_size && heap_r[c + 1] < heap_r[c]) c++;
        if (heap_r[i] <= heap_r[c]) break;
        heap_swap(i, c);
        i = c;
    }
}
static int feasible(long long t, const Bay* bays, int n, const Crane* cranes, int m) {
    heap_size = 0;
    int j = 0;
    for (int i = 0; i < n; i++) {
        while (j < m && cranes[j].l <= bays[i].x) {
            if (t >= cranes[j].s) heap_push(cranes[j].r, t / cranes[j].s);
            j++;
        }
        long long need = bays[i].q;
        while (need > 0) {
            if (!heap_size) return 0;
            if (heap_r[0] < bays[i].x) {
                heap_pop();
                continue;
            }
            long long take = heap_cap[0] < need ? heap_cap[0] : need;
            need -= take;
            heap_cap[0] -= take;
            if (!heap_cap[0]) heap_pop();
        }
    }
    return 1;
}

long long fastest_unload(Bay* bays, int n, Crane* cranes, int m) {
    qsort(bays, n, sizeof(Bay), bay_order);
    qsort(cranes, m, sizeof(Crane), crane_order);
    long long total = 0, slowest = 0;
    for (int i = 0; i < n; i++) total += bays[i].q;
    for (int i = 0; i < m; i++)
        if (cranes[i].s > slowest) slowest = cranes[i].s;
    long long low = 1, high = total * slowest;
    if (!feasible(high, bays, n, cranes, m)) return -1;
    while (low < high) {
        long long mid = (low + high) / 2;
        if (feasible(mid, bays, n, cranes, m)) high = mid;
        else low = mid + 1;
    }
    return low;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    static Bay bays[20005];
    static Crane cranes[20005];
    for (int i = 0; i < n; i++) scanf("%d %d", &bays[i].x, &bays[i].q);
    for (int i = 0; i < m; i++) scanf("%d %d %d", &cranes[i].l, &cranes[i].r, &cranes[i].s);
    printf("%lld\n", fastest_unload(bays, n, cranes, m));
    return 0;
}
