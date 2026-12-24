#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* x, const void* y) {
    int p = *(const int*)x, q = *(const int*)y;
    return (p > q) - (p < q);
}
/* corridor i joins a[i] and b[i] and takes w[i] seconds. Return the allowed rounds. */
long long count_rounds(int n, int m, int t, const int* a, const int* b, const int* w) {
    int* start = (int*)calloc(n + 2, sizeof(int));
    int* fill = (int*)calloc(n + 2, sizeof(int));
    int* list = (int*)malloc((2 * m + 1) * sizeof(int));
    for (int i = 0; i < m; i++) {
        start[a[i] + 1]++;
        start[b[i] + 1]++;
    }
    for (int r = 1; r <= n + 1; r++) start[r] += start[r - 1];
    for (int r = 1; r <= n; r++) fill[r] = start[r];
    for (int i = 0; i < m; i++) {
        list[fill[a[i]]++] = w[i];
        list[fill[b[i]]++] = w[i];
    }
    long long answer = 0;
    for (int r = 1; r <= n; r++) {
        int low = start[r], high = start[r + 1] - 1;
        qsort(list + low, start[r + 1] - low, sizeof(int), by_value);
        while (low < high) {
            if (list[low] + list[high] <= t) {
                answer += high - low;
                low++;
            } else {
                high--;
            }
        }
    }
    free(start);
    free(fill);
    free(list);
    return answer;
}

int main(void) {
    int n, m, t;
    if (scanf("%d %d %d", &n, &m, &t) != 3) return 0;
    int* a = (int*)malloc((m + 1) * sizeof(int));
    int* b = (int*)malloc((m + 1) * sizeof(int));
    int* w = (int*)malloc((m + 1) * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d %d", &a[i], &b[i], &w[i]);
    printf("%lld\n", count_rounds(n, m, t, a, b, w));
    return 0;
}
