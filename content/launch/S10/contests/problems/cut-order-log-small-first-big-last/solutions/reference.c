#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the number of ways modulo 1000000007. */
long long shift_splits(const int* bill, int n) {
    const long long mod = 1000000007;
    long long ways = 1;
    int* starts = (int*)malloc(n * sizeof(int));
    int* high = (int*)malloc(n * sizeof(int));
    long long* sums = (long long*)calloc(n + 1, sizeof(long long));
    int size = 0, tall = 0;
    for (int i = 0; i < n; i++) {
        int x = bill[i];
        while (size > 0 && bill[starts[size - 1]] > x) size--;
        starts[size++] = i;
        sums[size] = (sums[size - 1] + ways) % mod;
        while (tall > 0 && bill[high[tall - 1]] <= x) tall--;
        int wall = tall == 0 ? -1 : high[tall - 1];
        high[tall++] = i;
        int low = 0, top = size;
        while (low < top) {
            int mid = (low + top) / 2;
            if (starts[mid] > wall) top = mid;
            else low = mid + 1;
        }
        ways = (sums[size] - sums[low] + mod) % mod;
    }
    free(starts);
    free(high);
    free(sums);
    return ways;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* bill = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &bill[i]);
    printf("%lld\n", shift_splits(bill, n));
    free(bill);
    return 0;
}
