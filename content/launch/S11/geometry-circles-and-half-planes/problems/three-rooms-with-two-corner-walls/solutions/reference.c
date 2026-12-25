#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int n;
static long long *vx, *vy, *pre, *cap_of;
static int *end_of, *window_of;

static int possible(long long need) {
    int j = 0;
    for (int i = 0; i < 2 * n; i++) {
        if (j <= i) j = i + 1;
        long long cap;
        while ((cap = pre[j] - pre[i] + vx[j] * vy[i] - vy[j] * vx[i]) < need) j++;
        end_of[i] = j;
        cap_of[i] = cap;
    }
    int head = 0, tail = 0, k = 0;
    for (int i = 0; i < n; i++) {
        while (k < 2 * n && end_of[k] <= i + n) {
            while (tail > head && cap_of[window_of[tail - 1]] >= cap_of[k]) tail--;
            window_of[tail++] = k++;
        }
        while (tail > head && window_of[head] < end_of[i]) head++;
        if (tail > head && cap_of[i] + cap_of[window_of[head]] <= pre[n] - need) return 1;
    }
    return 0;
}

/* (x[i], y[i]) are the corners, counter-clockwise. Returns twice the area of the smallest room. */
long long best_smallest_room(int count, const long long* x, const long long* y) {
    n = count;
    vx = (long long*)malloc(3 * n * sizeof(long long));
    vy = (long long*)malloc(3 * n * sizeof(long long));
    pre = (long long*)calloc(3 * n, sizeof(long long));
    cap_of = (long long*)malloc(2 * n * sizeof(long long));
    end_of = (int*)malloc(2 * n * sizeof(int));
    window_of = (int*)malloc(2 * n * sizeof(int));
    for (int i = 0; i < 3 * n; i++) {
        vx[i] = x[i % n] - x[0];
        vy[i] = y[i % n] - y[0];
    }
    for (int i = 0; i + 1 < 3 * n; i++) pre[i + 1] = pre[i] + vx[i] * vy[i + 1] - vy[i] * vx[i + 1];
    long long low = 1, high = pre[n] / 3;
    while (low < high) {
        long long mid = (low + high + 1) / 2;
        if (possible(mid)) {
            low = mid;
        } else {
            high = mid - 1;
        }
    }
    free(vx);
    free(vy);
    free(pre);
    free(cap_of);
    free(end_of);
    free(window_of);
    return low;
}

int main(void) {
    int count;
    if (scanf("%d", &count) != 1) return 0;
    long long* x = (long long*)malloc(count * sizeof(long long));
    long long* y = (long long*)malloc(count * sizeof(long long));
    for (int i = 0; i < count; i++) scanf("%lld %lld", &x[i], &y[i]);
    printf("%lld\n", best_smallest_room(count, x, y));
    free(x);
    free(y);
    return 0;
}
