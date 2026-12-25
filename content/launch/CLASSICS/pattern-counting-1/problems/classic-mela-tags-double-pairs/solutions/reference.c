#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* a, const void* b) {
    long long x = *(const long long*)a, y = *(const long long*)b;
    return (x > y) - (x < y);
}

static int place_of(const long long* v, int m, long long x) {
    int lo = 0, hi = m - 1;
    while (lo <= hi) {
        int mid = (lo + hi) / 2;
        if (v[mid] == x) return mid;
        if (v[mid] < x) lo = mid + 1;
        else hi = mid - 1;
    }
    return -1;
}

int can_pair_all(const int* tags, int n) {
    long long* v = (long long*)malloc(n * sizeof(long long));
    int* left = (int*)calloc(n, sizeof(int));
    for (int i = 0; i < n; i++) v[i] = tags[i];
    qsort(v, n, sizeof(long long), by_value);
    int m = 0;
    for (int i = 0; i < n; i++) {
        if (m == 0 || v[m - 1] != v[i]) v[m++] = v[i];
        left[m - 1]++;
    }
    /* negatives from the end of their block, then the rest from the start: smallest absolute value first */
    int first = 0;
    while (first < m && v[first] < 0) first++;
    int ok = 1;
    for (int step = 0; step < m && ok; step++) {
        int i = step < m - first ? first + step : m - 1 - step;
        if (left[i] == 0) continue;
        if (v[i] == 0) {
            ok = left[i] % 2 == 0;
            continue;
        }
        int j = place_of(v, m, 2 * v[i]);
        if (j < 0 || left[j] < left[i]) ok = 0;
        else left[j] -= left[i];
    }
    free(v);
    free(left);
    return ok;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* tags = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &tags[i]);
    puts(can_pair_all(tags, n) ? "YES" : "NO");
    free(tags);
    return 0;
}
