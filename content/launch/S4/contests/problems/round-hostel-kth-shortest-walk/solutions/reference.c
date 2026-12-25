#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* a, const void* b) {
    long long x = *(const long long*)a, y = *(const long long*)b;
    return (x > y) - (x < y);
}

/* Returns the k-th smallest of the shorter-way distances between all pairs of doors. */
int kth_walk(int n, int L, long long k, const int* a) {
    long long* doors = (long long*)malloc(2 * (size_t)n * sizeof(long long));
    for (int i = 0; i < n; i++) doors[i] = a[i];
    qsort(doors, n, sizeof(long long), by_value);
    for (int i = 0; i < n; i++) doors[i + n] = doors[i] + L;
    int low = 0, high = L / 2;
    while (low < high) {
        int mid = low + (high - low) / 2;
        long long pairs = 0;
        for (int i = 0, j = 0; i < n; i++) {
            if (j <= i) j = i + 1;
            while (j < i + n && doors[j] <= doors[i] + mid) j++;
            pairs += j - i - 1;
        }
        if (pairs >= k) high = mid;
        else low = mid + 1;
    }
    free(doors);
    return low;
}

static int rooms[80005];

int main(void) {
    int n, L;
    long long k;
    if (scanf("%d %d %lld", &n, &L, &k) != 3) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &rooms[i]);
    printf("%d\n", kth_walk(n, L, k, rooms));
    return 0;
}
