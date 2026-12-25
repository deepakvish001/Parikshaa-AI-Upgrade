#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* x, const void* y) {
    long long a = *(const long long*)x, b = *(const long long*)y;
    return a < b ? -1 : a > b;
}

/* dish[i] is the dish in box i. Return the sum of the lone counts of all blocks. */
long long lone_total(int n, const int* dish) {
    long long* boxes = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) boxes[i] = (long long)dish[i] * 1000000 + i + 1;
    qsort(boxes, n, sizeof(long long), by_value);
    long long total = 0;
    int i = 0;
    while (i < n) {
        long long d = boxes[i] / 1000000, k = 0;
        int j = i;
        while (j < n && boxes[j] / 1000000 == d) j++;
        for (int t = i; t < j; t += 2) {
            long long from = boxes[t] % 1000000;
            long long to = t + 1 < j ? boxes[t + 1] % 1000000 : n + 1;
            k += to - from;
        }
        total += k * (n + 1 - k);
        i = j;
    }
    free(boxes);
    return total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* dish = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &dish[i]);
    printf("%lld\n", lone_total(n, dish));
    free(dish);
    return 0;
}
