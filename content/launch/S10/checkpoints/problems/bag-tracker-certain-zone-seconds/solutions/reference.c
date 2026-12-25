#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* log[i] is 0 for a missed second. Return the number of certain seconds, or -1. */
int certain_seconds(int n, int m, const int* log) {
    int* low = (int*)malloc(n * sizeof(int));
    int* high = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) {
        low[i] = log[i] ? log[i] : 1;
        high[i] = log[i] ? log[i] : m;
    }
    for (int i = 1; i < n; i++) {
        if (low[i - 1] - 1 > low[i]) low[i] = low[i - 1] - 1;
        if (high[i - 1] + 1 < high[i]) high[i] = high[i - 1] + 1;
    }
    int certain = 0;
    for (int i = n - 1; i >= 0; i--) {
        if (i + 1 < n) {
            if (low[i + 1] - 1 > low[i]) low[i] = low[i + 1] - 1;
            if (high[i + 1] + 1 < high[i]) high[i] = high[i + 1] + 1;
        }
        if (low[i] > high[i]) {
            certain = -1;
            break;
        }
        certain += low[i] == high[i];
    }
    free(low);
    free(high);
    return certain;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* log = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &log[i]);
    printf("%d\n", certain_seconds(n, m, log));
    free(log);
    return 0;
}
