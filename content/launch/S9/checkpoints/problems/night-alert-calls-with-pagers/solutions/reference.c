#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* x, const void* y) {
    int a = *(const int*)x, b = *(const int*)y;
    return (a > b) - (a < b);
}

/* p[i] is the senior of member i, for i = 2..n. Returns the smallest minute. */
int alert_time(int n, const int* p, int k) {
    int* head = (int*)calloc(n + 1, sizeof(int));
    int* link = (int*)calloc(n + 1, sizeof(int));
    int* latest = (int*)calloc(n + 1, sizeof(int));
    int* times = (int*)calloc(n + 1, sizeof(int));
    for (int v = 2; v <= n; v++) {
        link[v] = head[p[v]];
        head[p[v]] = v;
    }
    int low = 0, high = n - 1;
    while (low < high) {
        int mid = (low + high) / 2;
        int pagers = 0;
        for (int v = n; v >= 1; v--) {
            int size = 0;
            for (int c = head[v]; c; c = link[c]) times[size++] = latest[c];
            if (size > 1) qsort(times, size, sizeof(int), by_value);
            int kept = 0;
            for (int i = 0; i < size; i++)
                if (times[i] > kept) kept++;
            int first = size - kept;
            pagers += first;
            latest[v] = mid;
            for (int j = 0; j < kept; j++)
                if (times[first + j] - j - 1 < latest[v]) latest[v] = times[first + j] - j - 1;
        }
        if (pagers <= k) high = mid;
        else low = mid + 1;
    }
    free(head);
    free(link);
    free(latest);
    free(times);
    return low;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* p = (int*)calloc(n + 1, sizeof(int));
    for (int i = 2; i <= n; i++) scanf("%d", &p[i]);
    printf("%d\n", alert_time(n, p, k));
    free(p);
    return 0;
}
