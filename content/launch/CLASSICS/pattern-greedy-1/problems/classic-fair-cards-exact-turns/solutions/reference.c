#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* a, const void* b) {
    return *(const int*)a - *(const int*)b;
}

/* values holds the n numbers on the cards. Returns the largest total. */
long long best_total(int n, int k, int* values) {
    qsort(values, n, sizeof(int), by_value);
    long long total = 0;
    int smallest = 1000000000;
    for (int i = 0; i < n; i++) {
        int value = values[i];
        if (value < 0 && k > 0) {
            value = -value;
            k--;
        }
        total += value;
        if (abs(value) < smallest) smallest = abs(value);
    }
    if (k % 2 == 1) total -= 2LL * smallest;
    return total;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* values = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &values[i]);
    printf("%lld\n", best_total(n, k, values));
    free(values);
    return 0;
}
