#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* x, const void* y) { long long a = *(const long long*)x, b = *(const long long*)y; return (a > b) - (a < b); }
static int below(const long long* keys, int size, long long wanted) {
    int low = 0, high = size;
    while (low < high) {
        int mid = (low + high) / 2;
        if (keys[mid] < wanted) low = mid + 1;
        else high = mid;
    }
    return low;
}
/* Returns the number of runs whose XOR equals their largest number. */
long long count_runs(int n, const int* a) {
    int* first = (int*)malloc(sizeof(int) * n);
    int* last = (int*)malloc(sizeof(int) * n);
    int* stack = (int*)malloc(sizeof(int) * n);
    int* prefix = (int*)calloc(n + 1, sizeof(int));
    long long* keys = (long long*)malloc(sizeof(long long) * (n + 1));
    int size = 0;
    for (int i = 0; i < n; i++) {
        last[i] = n;
        while (size > 0 && a[stack[size - 1]] < a[i]) last[stack[--size]] = i;
        first[i] = size == 0 ? -1 : stack[size - 1];
        stack[size++] = i;
    }
    for (int i = 0; i < n; i++) prefix[i + 1] = prefix[i] ^ a[i];
    long long base = n + 1;
    for (int i = 0; i <= n; i++) keys[i] = prefix[i] * base + i;
    qsort(keys, n + 1, sizeof(long long), by_value);
    long long total = 0;
    for (int i = 0; i < n; i++) {
        int left = first[i], right = last[i];
        if (i - left <= right - i) {
            for (int start = left + 1; start <= i; start++) {
                long long value = prefix[start] ^ a[i];
                total += below(keys, n + 1, value * base + right + 1) - below(keys, n + 1, value * base + i + 1);
            }
        } else {
            for (int end = i + 1; end <= right; end++) {
                long long value = prefix[end] ^ a[i];
                total += below(keys, n + 1, value * base + i + 1) - below(keys, n + 1, value * base + left + 1);
            }
        }
    }
    free(first);
    free(last);
    free(stack);
    free(prefix);
    free(keys);
    return total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* a = (int*)malloc(sizeof(int) * n);
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%lld\n", count_runs(n, a));
    free(a);
    return 0;
}
