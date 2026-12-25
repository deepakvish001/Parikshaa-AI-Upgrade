#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { int stage, start, end, joy; } Show;

static int by_end(const void* a, const void* b) {
    return ((const Show*)a)->end - ((const Show*)b)->end;
}

static int up_to(const int* ends, int size, int limit) {
    int lo = 0, hi = size;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (ends[mid] <= limit) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}

/* shows holds 4 numbers a show: stage, start, end, joy. */
int best_joy(int n, const int* shows, int w) {
    static Show list[40000];
    static int ends[2][40000], top[2][40001];
    int size[2] = {0, 0};
    for (int i = 0; i < n; i++) {
        list[i].stage = shows[4 * i];
        list[i].start = shows[4 * i + 1];
        list[i].end = shows[4 * i + 2];
        list[i].joy = shows[4 * i + 3];
    }
    qsort(list, n, sizeof(Show), by_end);
    top[0][0] = top[1][0] = 0;
    for (int i = 0; i < n; i++) {
        int mine = list[i].stage - 1;
        int same = top[mine][up_to(ends[mine], size[mine], list[i].start)];
        int other = top[1 - mine][up_to(ends[1 - mine], size[1 - mine], list[i].start - w)];
        int total = list[i].joy + (same > other ? same : other);
        ends[mine][size[mine]] = list[i].end;
        top[mine][size[mine] + 1] = total > top[mine][size[mine]] ? total : top[mine][size[mine]];
        size[mine]++;
    }
    return top[0][size[0]] > top[1][size[1]] ? top[0][size[0]] : top[1][size[1]];
}

int main(void) {
    int n, w;
    if (scanf("%d %d", &n, &w) != 2) return 0;
    static int shows[160000];
    for (int i = 0; i < 4 * n; i++) scanf("%d", &shows[i]);
    printf("%d\n", best_joy(n, shows, w));
    return 0;
}
