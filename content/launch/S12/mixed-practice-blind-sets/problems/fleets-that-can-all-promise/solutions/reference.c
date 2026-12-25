#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int keeps(const int* a, int n, int k, int low, int x, int* prefix, int* tree, int* dp) {
    int size = 2 * n + 1;
    prefix[0] = 0;
    for (int i = 0; i < n; i++) prefix[i + 1] = prefix[i] + (a[i] >= x ? 1 : -1);
    for (int i = 0; i <= size; i++) tree[i] = -1;
    for (int i = 0; i <= n; i++) dp[i] = -1;
    dp[0] = 0;
    for (int i = low; i <= n; i++) {
        int j = i - low;
        if (dp[j] >= 0)
            for (int at = prefix[j] + n + 1; at <= size; at += at & -at)
                if (tree[at] < dp[j]) tree[at] = dp[j];
        int found = -1;
        for (int at = prefix[i] + n + 1; at > 0; at &= at - 1)
            if (tree[at] > found) found = tree[at];
        if (found >= 0) dp[i] = found + 1;
    }
    return dp[n] >= k;
}

static int by_value(const void* x, const void* y) {
    int p = *(const int*)x, q = *(const int*)y;
    return (p > q) - (p < q);
}

/* a holds the powers. Return the largest promise, or -1. */
int best_promise(int n, int k, int low, const int* a) {
    if ((long long)k * low > n) return -1;
    int* values = (int*)malloc(n * sizeof(int));
    int* prefix = (int*)malloc((n + 1) * sizeof(int));
    int* dp = (int*)malloc((n + 1) * sizeof(int));
    int* tree = (int*)malloc((2 * n + 2) * sizeof(int));
    memcpy(values, a, n * sizeof(int));
    qsort(values, n, sizeof(int), by_value);
    int left = 0, right = n - 1;
    while (left < right) {
        int mid = (left + right + 1) / 2;
        if (keeps(a, n, k, low, values[mid], prefix, tree, dp)) left = mid;
        else right = mid - 1;
    }
    int result = values[left];
    free(values); free(prefix); free(dp); free(tree);
    return result;
}

int main(void) {
    int n, k, low;
    if (scanf("%d %d %d", &n, &k, &low) != 3) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) if (scanf("%d", &a[i]) != 1) return 0;
    printf("%d\n", best_promise(n, k, low, a));
    free(a);
    return 0;
}
