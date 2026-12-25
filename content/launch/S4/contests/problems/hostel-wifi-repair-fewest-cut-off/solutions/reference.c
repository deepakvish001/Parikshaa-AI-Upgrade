#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* a, const void* b) {
    int x = *(const int*)a, y = *(const int*)b;
    return (x > y) - (x < y);
}

static int smaller(const int* a, int n, int x) {
    int low = 0, high = n;
    while (low < high) {
        int mid = (low + high) / 2;
        if (a[mid] < x) low = mid + 1;
        else high = mid;
    }
    return low;
}

/* Student i is online from minute l[i] to r[i]. Returns the disturbed count and writes the start. */
int quiet_window(int n, int T, int d, const int* l, const int* r, int* start) {
    int* starts = (int*)malloc(n * sizeof(int));
    int* ends = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) {
        starts[i] = l[i];
        ends[i] = r[i];
    }
    qsort(starts, n, sizeof(int), by_value);
    qsort(ends, n, sizeof(int), by_value);
    int best = n + 1;
    *start = 0;
    for (int i = -1; i < n; i++) {
        int s = i < 0 ? 0 : ends[i] + 1;
        if (s > T - d) break;
        int hit = n - smaller(ends, n, s) - (n - smaller(starts, n, s + d));
        if (hit < best) {
            best = hit;
            *start = s;
        }
    }
    free(starts);
    free(ends);
    return best;
}

static int left_at[100005], right_at[100005];

int main(void) {
    int n, T, d;
    if (scanf("%d %d %d", &n, &T, &d) != 3) return 0;
    for (int i = 0; i < n; i++) scanf("%d %d", &left_at[i], &right_at[i]);
    int start;
    int hit = quiet_window(n, T, d, left_at, right_at, &start);
    printf("%d %d\n", hit, start);
    return 0;
}
