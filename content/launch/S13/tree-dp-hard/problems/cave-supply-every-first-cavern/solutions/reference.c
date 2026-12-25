#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long rest, load;
    int child; /* 0 for the passage towards cavern 1 */
} Sledge;

static int by_rest(const void* a, const void* b) {
    long long x = ((const Sledge*)a)->rest, y = ((const Sledge*)b)->rest;
    return (x < y) - (x > y);
}
/* up[i], load[i], ride[i] for i = 2..n. Write the answers to answer[1..n]. */
void finish_times(int n, const int* up, const long long* load, const long long* ride, long long* answer) {
    int* first = (int*)calloc(n + 1, sizeof(int));
    int* other = (int*)calloc(n + 1, sizeof(int));
    for (int i = n; i >= 2; i--) {
        other[i] = first[up[i]];
        first[up[i]] = i;
    }
    long long* down = (long long*)calloc(n + 1, sizeof(long long));
    long long* above = (long long*)calloc(n + 1, sizeof(long long));
    long long* before = (long long*)calloc(n + 1, sizeof(long long));
    Sledge* items = (Sledge*)malloc((n + 1) * sizeof(Sledge));
    for (int v = n; v >= 1; v--) {
        int d = 0;
        for (int c = first[v]; c; c = other[c]) items[d++] = (Sledge){ride[c] + down[c], load[c], c};
        qsort(items, d, sizeof(Sledge), by_rest);
        long long clock = 0;
        for (int i = 0; i < d; i++) {
            clock += items[i].load;
            if (clock + items[i].rest > down[v]) down[v] = clock + items[i].rest;
        }
    }
    for (int v = 1; v <= n; v++) {
        int d = 0;
        for (int c = first[v]; c; c = other[c]) items[d++] = (Sledge){ride[c] + down[c], load[c], c};
        if (v > 1) items[d++] = (Sledge){above[v], load[v], 0};
        qsort(items, d, sizeof(Sledge), by_rest);
        long long clock = 0;
        for (int i = 0; i < d; i++) {
            clock += items[i].load;
            long long done = clock + items[i].rest;
            before[i + 1] = done > before[i] ? done : before[i];
        }
        answer[v] = before[d];
        long long after = 0;
        for (int i = d - 1; i >= 0; i--) {
            int c = items[i].child;
            if (c) {
                long long later = after - items[i].load;
                above[c] = ride[c] + (later > before[i] ? later : before[i]);
            }
            if (clock + items[i].rest > after) after = clock + items[i].rest;
            clock -= items[i].load;
        }
    }
    free(first);
    free(other);
    free(down);
    free(above);
    free(before);
    free(items);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* up = (int*)calloc(n + 1, sizeof(int));
    long long* load = (long long*)calloc(n + 1, sizeof(long long));
    long long* ride = (long long*)calloc(n + 1, sizeof(long long));
    long long* answer = (long long*)calloc(n + 1, sizeof(long long));
    for (int i = 2; i <= n; i++) scanf("%d %lld %lld", &up[i], &load[i], &ride[i]);
    finish_times(n, up, load, ride, answer);
    for (int v = 1; v <= n; v++) printf("%lld\n", answer[v]);
    free(up);
    free(load);
    free(ride);
    free(answer);
    return 0;
}
