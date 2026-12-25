#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { int s, e; } Shift;

static int by_start(const void* a, const void* b) {
    return ((const Shift*)a)->s - ((const Shift*)b)->s;
}

/* Villager i can come at s[i] and stays until e[i]. Return the count, or -1. */
int fewest_watchers(int n, int L, int h, const int* s, const int* e) {
    Shift* shifts = (Shift*)malloc(n * sizeof(Shift));
    for (int i = 0; i < n; i++) { shifts[i].s = s[i]; shifts[i].e = e[i]; }
    qsort(shifts, n, sizeof(Shift), by_start);
    int at = 0, end = 0, best = 0, count = 0;
    while (end < L) {
        int limit = count ? end - h : 0;
        while (at < n && shifts[at].s <= limit) {
            if (shifts[at].e > best) best = shifts[at].e;
            at++;
        }
        if (best <= end) { count = -1; break; }
        end = best;
        count++;
    }
    free(shifts);
    return count;
}

int main(void) {
    int n, L, h;
    if (scanf("%d %d %d", &n, &L, &h) != 3) return 0;
    int* s = (int*)malloc(n * sizeof(int));
    int* e = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d", &s[i], &e[i]);
    printf("%d\n", fewest_watchers(n, L, h, s, e));
    free(s);
    free(e);
    return 0;
}
