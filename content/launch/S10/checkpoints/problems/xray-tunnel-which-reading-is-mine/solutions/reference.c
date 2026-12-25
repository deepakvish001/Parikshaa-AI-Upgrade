#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int below(const long long* go, int n, long long x) {
    int lo = 0, hi = n;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (go[mid] < x) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}
/* come and go are 0-indexed. Fill low and high with indexes counted from 1; return 0 if there is no explanation. */
int possible_readings(int n, long long a, long long b, const long long* come, const long long* go, int* low, int* high) {
    for (int i = 0; i < n; i++)
        if (go[i] - come[i] < a || go[i] - come[i] > b) return 0;
    int* right = (int*)malloc(n * sizeof(int));
    int* left = (int*)malloc(n * sizeof(int));
    right[n - 1] = n - 1;
    left[0] = 0;
    for (int i = n - 2; i >= 0; i--) right[i] = go[i] - come[i + 1] >= a ? right[i + 1] : i;
    for (int i = 1; i < n; i++) left[i] = go[i] - come[i - 1] <= b ? left[i - 1] : i;
    for (int i = 0; i < n; i++) {
        int first = below(go, n, come[i] + a);
        int last = below(go, n, come[i] + b + 1) - 1;
        low[i] = (left[i] > first ? left[i] : first) + 1;
        high[i] = (right[i] < last ? right[i] : last) + 1;
    }
    free(right);
    free(left);
    return 1;
}

int main(void) {
    int n;
    long long a, b;
    if (scanf("%d %lld %lld", &n, &a, &b) != 3) return 0;
    long long* come = (long long*)malloc(n * sizeof(long long));
    long long* go = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld", &come[i]);
    for (int i = 0; i < n; i++) scanf("%lld", &go[i]);
    int* low = (int*)malloc(n * sizeof(int));
    int* high = (int*)malloc(n * sizeof(int));
    if (!possible_readings(n, a, b, come, go, low, high)) {
        printf("-1\n");
    } else {
        for (int i = 0; i < n; i++) printf("%d %d\n", low[i], high[i]);
    }
    return 0;
}
