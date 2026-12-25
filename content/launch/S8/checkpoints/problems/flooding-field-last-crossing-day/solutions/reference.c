#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int can_cross(const int* t, int size, int c, int w, int day) {
    static int best[40000], queue[400000];
    static char done[40000];
    int head = 200000, tail = 200000;
    for (int x = 0; x < size; x++) {
        best[x] = size + 1;
        done[x] = 0;
    }
    for (int x = 0; x < size; x += c) {
        best[x] = t[x] <= day;
        if (best[x]) queue[tail++] = x;
        else queue[--head] = x;
    }
    while (head < tail) {
        int x = queue[head++];
        if (done[x]) continue;
        done[x] = 1;
        if (best[x] > w) return 0;
        if (x % c == c - 1) return 1;
        int near[4] = {x - c, x + c, x % c ? x - 1 : -1, (x + 1) % c ? x + 1 : -1};
        for (int k = 0; k < 4; k++) {
            int y = near[k];
            if (y < 0 || y >= size) continue;
            int wet = t[y] <= day;
            int value = best[x] + wet;
            if (value < best[y]) {
                best[y] = value;
                if (wet) queue[tail++] = y;
                else queue[--head] = y;
            }
        }
    }
    return 0;
}

static int by_value(const void* a, const void* b) {
    return *(const int*)a - *(const int*)b;
}

/* t holds the r rows one after another. */
int last_day(int r, int c, const int* t, int w) {
    static int days[40000];
    int size = r * c, m = 0;
    for (int x = 0; x < size; x++) days[x] = t[x];
    qsort(days, size, sizeof(int), by_value);
    for (int x = 0; x < size; x++)
        if (m == 0 || days[m - 1] != days[x]) days[m++] = days[x];
    int lo = 0, hi = m;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (can_cross(t, size, c, w, days[mid])) lo = mid + 1;
        else hi = mid;
    }
    return lo < m ? days[lo] - 1 : -1;
}

int main(void) {
    static int t[40000];
    int r, c, w;
    if (scanf("%d %d %d", &r, &c, &w) != 3) return 0;
    for (int x = 0; x < r * c; x++) scanf("%d", &t[x]);
    printf("%d\n", last_day(r, c, t, w));
    return 0;
}
