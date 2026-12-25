#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int possible(const int* pre, int n, int* trips, int* queue, int k, int a, int b, int limit) {
    int none = n + 1;
    for (int i = 1; i <= n; i++) trips[i] = none;
    trips[0] = 0;
    int head = 0, tail = 0, light = 0;
    for (int i = 1; i <= n; i++) {
        int j = i - a;
        if (j >= 0 && trips[j] < none) {
            while (tail > head && trips[queue[tail - 1]] >= trips[j]) tail--;
            queue[tail++] = j;
        }
        while (pre[i] - pre[light] > limit) light++;
        int low = light > i - b ? light : i - b;
        while (tail > head && queue[head] < low) head++;
        if (tail > head) trips[i] = trips[queue[head]] + 1;
    }
    return trips[n] <= k;
}
/* w holds n weights. Returns the smallest strain or -1. */
int lightest_limit(int n, int k, int a, int b, const int* w) {
    int* pre = (int*)calloc(n + 1, sizeof(int));
    int* trips = (int*)malloc((n + 1) * sizeof(int));
    int* queue = (int*)malloc((n + 1) * sizeof(int));
    for (int i = 0; i < n; i++) pre[i + 1] = pre[i] + w[i];
    int lo = 1, hi = pre[n];
    if (!possible(pre, n, trips, queue, k, a, b, hi)) return -1;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (possible(pre, n, trips, queue, k, a, b, mid)) hi = mid;
        else lo = mid + 1;
    }
    free(pre);
    free(trips);
    free(queue);
    return lo;
}

int main(void) {
    int n, k, a, b;
    if (scanf("%d %d %d %d", &n, &k, &a, &b) != 4) return 0;
    int* w = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &w[i]);
    printf("%d\n", lightest_limit(n, k, a, b, w));
    return 0;
}
