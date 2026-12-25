#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int up(const void* a, const void* b) {
    int x = *(const int*)a, y = *(const int*)b;
    return (x > y) - (x < y);
}
static int size_, *low, *lazy;
static void add(int count, int value) {
    if (count == 0) return;
    int k = size_ + count - 1;
    low[k] += value;
    lazy[k] += value;
    while (k > 1) {
        if (k & 1) {
            low[k - 1] += value;
            lazy[k - 1] += value;
        }
        k >>= 1;
        low[k] = (low[2 * k] < low[2 * k + 1] ? low[2 * k] : low[2 * k + 1]) + lazy[k];
    }
}

/* Writes the start (from 1) into start and returns the length, or returns -1. */
int shortest_run(int n, const int* s, int m, const int* r, int* start) {
    int* need = (int*)malloc(m * sizeof(int));
    for (int j = 0; j < m; j++) need[j] = r[j];
    qsort(need, m, sizeof(int), up);
    size_ = 1;
    while (size_ < m) size_ *= 2;
    low = (int*)malloc(2 * size_ * sizeof(int));
    lazy = (int*)calloc(2 * size_, sizeof(int));
    for (int k = 0; k < 2 * size_; k++) low[k] = 1000000000;
    for (int j = 0; j < m; j++) low[size_ + j] = j - m;
    for (int k = size_ - 1; k > 0; k--) low[k] = low[2 * k] < low[2 * k + 1] ? low[2 * k] : low[2 * k + 1];
    int* able = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) {
        int a = 0, b = m;
        while (a < b) {
            int mid = (a + b) / 2;
            if (need[mid] <= s[i]) a = mid + 1;
            else b = mid;
        }
        able[i] = a;
    }
    int best = -1, left = 0;
    for (int right = 0; right < n; right++) {
        add(able[right], 1);
        while (low[1] >= 0) {
            int length = right - left + 1;
            if (best < 0 || length < best) {
                best = length;
                *start = left + 1;
            }
            add(able[left], -1);
            left++;
        }
    }
    free(need);
    free(able);
    free(low);
    free(lazy);
    return best;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* s = (int*)malloc(n * sizeof(int));
    int* r = (int*)malloc(m * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &s[i]);
    for (int i = 0; i < m; i++) scanf("%d", &r[i]);
    int start = 0;
    int length = shortest_run(n, s, m, r, &start);
    if (length < 0) printf("-1\n");
    else printf("%d %d\n", length, start);
    return 0;
}
