#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Write the three 1-based starting plots into ans. */
void best_blocks(int n, const int* a, int k, int* ans) {
    int m = n - k + 1;
    long long* w = (long long*)calloc(m, sizeof(long long));
    int* left = (int*)calloc(m, sizeof(int));
    int* right = (int*)calloc(m, sizeof(int));
    for (int i = 0; i < k; i++) w[0] += a[i];
    for (int i = 1; i < m; i++) w[i] = w[i - 1] + a[i + k - 1] - a[i - 1];
    for (int i = 1; i < m; i++) left[i] = w[i] > w[left[i - 1]] ? i : left[i - 1];
    right[m - 1] = m - 1;
    for (int i = m - 2; i >= 0; i--) right[i] = w[i] >= w[right[i + 1]] ? i : right[i + 1];
    long long top = -1;
    for (int mid = k; mid < m - k; mid++) {
        int x = left[mid - k], y = right[mid + k];
        long long total = w[x] + w[mid] + w[y];
        if (total > top) {
            top = total;
            ans[0] = x + 1;
            ans[1] = mid + 1;
            ans[2] = y + 1;
        }
    }
    free(w);
    free(left);
    free(right);
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    int ans[3];
    best_blocks(n, a, k, ans);
    printf("%d %d %d\n", ans[0], ans[1], ans[2]);
    free(a);
    return 0;
}
