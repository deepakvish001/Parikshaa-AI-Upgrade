#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int by_value(const void* a, const void* b) {
    int x = *(const int*)a, y = *(const int*)b;
    return (x > y) - (x < y);
}

int longest_block(int n, int c, int limit, const int* a, const int* d) {
    int* sorted = (int*)malloc(n * sizeof(int));
    int* id = (int*)malloc(n * sizeof(int));
    int* plays = (int*)calloc(n, sizeof(int));
    for (int i = 0; i < n; i++) sorted[i] = a[i];
    qsort(sorted, n, sizeof(int), by_value);
    for (int i = 0; i < n; i++) id[i] = (int)((int*)bsearch(&a[i], sorted, n, sizeof(int), by_value) - sorted);
    long long total = 0;
    int left = 0, best = 0;
    for (int right = 0; right < n; right++) {
        int x = id[right];
        plays[x]++;
        total += d[right];
        while (plays[x] > c || total > limit) {
            plays[id[left]]--;
            total -= d[left];
            left++;
        }
        if (right - left + 1 > best) best = right - left + 1;
    }
    free(sorted);
    free(id);
    free(plays);
    return best;
}

int main(void) {
    int n, c, limit;
    if (scanf("%d %d %d", &n, &c, &limit) != 3) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    int* d = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int i = 0; i < n; i++) scanf("%d", &d[i]);
    printf("%d\n", longest_block(n, c, limit, a, d));
    free(a);
    free(d);
    return 0;
}
