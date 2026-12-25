#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* a, const void* b) {
    int x = *(const int*)a, y = *(const int*)b;
    return (x > y) - (x < y);
}

/* rows[i] is 1 if person i can row. Returns the number of coracles, or -1. */
int fewest_coracles(const int* weight, const int* rows, int n, int limit) {
    int* rowers = (int*)malloc(sizeof(int) * n);
    int* others = (int*)malloc(sizeof(int) * n);
    int* fit = (int*)malloc(sizeof(int) * n);
    int a = 0, b = 0, top = 0, j = 0;
    for (int i = 0; i < n; i++) {
        if (rows[i]) rowers[a++] = weight[i];
        else others[b++] = weight[i];
    }
    qsort(rowers, a, sizeof(int), by_value);
    qsort(others, b, sizeof(int), by_value);
    for (int k = b - 1; k >= 0; k--) {
        while (j < a && rowers[j] + others[k] <= limit) fit[top++] = rowers[j++];
        if (top == 0) return -1;
        top--;
    }
    while (j < a) fit[top++] = rowers[j++];
    int low = 0, high = top - 1, pairs = 0;
    while (low < high) {
        if (fit[low] + fit[high] <= limit) {
            pairs++;
            low++;
        }
        high--;
    }
    free(rowers);
    free(others);
    free(fit);
    return n - b - pairs;
}

int main(void) {
    int n, limit;
    if (scanf("%d %d", &n, &limit) != 2) return 0;
    int* weight = (int*)malloc(sizeof(int) * n);
    int* rows = (int*)malloc(sizeof(int) * n);
    for (int i = 0; i < n; i++) scanf("%d", &weight[i]);
    for (int i = 0; i < n; i++) scanf("%d", &rows[i]);
    printf("%d\n", fewest_coracles(weight, rows, n, limit));
    free(weight);
    free(rows);
    return 0;
}
