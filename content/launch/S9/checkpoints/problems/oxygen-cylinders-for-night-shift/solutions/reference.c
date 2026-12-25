#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int fits(const long long* total, int n, long long size, int k, int g, int* used, int* window) {
    int far = n + 1;
    for (int i = 1; i <= n; i++) used[i] = far;
    used[0] = 0;
    int head = 0, tail = 0, low = 0;
    for (int end = g; end <= n; end++) {
        int start = end - g;
        if (used[start] < far) {
            while (tail > head && used[window[tail - 1]] >= used[start]) tail--;
            window[tail++] = start;
        }
        while (total[end] - total[low] > size) low++;
        while (tail > head && window[head] < low) head++;
        if (tail > head) used[end] = used[window[head]] + 1;
    }
    return used[n] <= k;
}

/* Returns the smallest size such that the hours split into at most k blocks of at least g hours each. */
long long smallest_cylinder(int n, const int* need, int k, int g) {
    long long* total = (long long*)malloc(sizeof(long long) * (n + 1));
    int* used = (int*)malloc(sizeof(int) * (n + 1));
    int* window = (int*)malloc(sizeof(int) * (n + 1));
    total[0] = 0;
    for (int i = 0; i < n; i++) total[i + 1] = total[i] + need[i];
    long long low = 0, high = total[n];
    while (high - low > 1) {
        long long mid = (low + high) / 2;
        if (fits(total, n, mid, k, g, used, window)) high = mid;
        else low = mid;
    }
    free(total);
    free(used);
    free(window);
    return high;
}

int main(void) {
    int n, k, g;
    if (scanf("%d %d %d", &n, &k, &g) != 3) return 0;
    int* need = (int*)malloc(sizeof(int) * n);
    for (int i = 0; i < n; i++) if (scanf("%d", &need[i]) != 1) return 0;
    printf("%lld\n", smallest_cylinder(n, need, k, g));
    return 0;
}
