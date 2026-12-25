#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int end, id;
} Item;

static int by_end(const void* a, const void* b) {
    int x = ((const Item*)a)->end, y = ((const Item*)b)->end;
    return (x > y) - (x < y);
}

static int up_to(const int* a, int size, int x) {
    int lo = 0, hi = size;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (a[mid] <= x) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}

/* Booking i wants [start[i], end[i]], pays pay[i] and goes in direction way[i]. Returns the largest total pay. */
long long best_pay(int n, int gap, const int* start, const int* end, const int* pay, const int* way) {
    static Item order[30000];
    static int ends[2][30000];
    static long long tops[2][30001];
    int size[2] = {0, 0};
    for (int i = 0; i < n; i++) {
        order[i].end = end[i];
        order[i].id = i;
    }
    qsort(order, n, sizeof(Item), by_end);
    long long answer = 0;
    for (int t = 0; t < n; t++) {
        int i = order[t].id;
        int w = way[i];
        long long same = tops[w][up_to(ends[w], size[w], start[i])];
        long long other = tops[1 - w][up_to(ends[1 - w], size[1 - w], start[i] - gap)];
        long long total = (same > other ? same : other) + pay[i];
        ends[w][size[w]] = end[i];
        tops[w][size[w] + 1] = tops[w][size[w]] > total ? tops[w][size[w]] : total;
        size[w]++;
        if (total > answer) answer = total;
    }
    return answer;
}

int main(void) {
    int n, gap;
    if (scanf("%d %d", &n, &gap) != 2) return 0;
    static int start[30000], end[30000], pay[30000], way[30000];
    for (int i = 0; i < n; i++) scanf("%d %d %d %d", &start[i], &end[i], &pay[i], &way[i]);
    printf("%lld\n", best_pay(n, gap, start, end, pay, way));
    return 0;
}
