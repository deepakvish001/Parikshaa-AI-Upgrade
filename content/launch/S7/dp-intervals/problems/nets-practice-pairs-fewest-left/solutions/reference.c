#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int fewest_left(const int* a, int n) {
    /* clear_[i][j]: cricketers i .. j-1 can all leave */
    static char clear_[305][305];
    for (int i = 0; i <= n; i++) clear_[i][i] = 1;
    for (int i = n - 2; i >= 0; i--) {
        for (int end = i + 2; end <= n; end += 2) {
            for (int k = i + 1; k < end; k += 2) {
                if (abs(a[i] - a[k]) <= 1 && clear_[i + 1][k] && clear_[k + 1][end]) {
                    clear_[i][end] = 1;
                    break;
                }
            }
        }
    }
    int left[305];
    left[0] = 0;
    for (int end = 1; end <= n; end++) {
        int low = left[end - 1] + 1;
        for (int start = end - 2; start >= 0; start -= 2)
            if (clear_[start][end] && left[start] < low) low = left[start];
        left[end] = low;
    }
    return left[n];
}

int main(void) {
    int n;
    int a[305];
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%d\n", fewest_left(a, n));
    return 0;
}
