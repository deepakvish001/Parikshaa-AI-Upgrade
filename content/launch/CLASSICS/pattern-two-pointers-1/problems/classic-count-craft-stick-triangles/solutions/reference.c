#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int compare_length(const void* x, const void* y) {
    int a = *(const int*)x, b = *(const int*)y;
    return (a > b) - (a < b);
}

long long count_triangles(int* a, int n) {
    qsort(a, n, sizeof(int), compare_length);
    long long total = 0;
    for (int k = n - 1; k >= 2; k--) {
        int i = 0, j = k - 1;
        while (i < j) {
            if (a[i] + a[j] > a[k]) {
                total += j - i;
                j--;
            } else {
                i++;
            }
        }
    }
    return total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%lld\n", count_triangles(a, n));
    free(a);
    return 0;
}
