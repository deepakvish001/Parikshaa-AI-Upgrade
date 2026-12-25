#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Return the number of valid ways modulo 1000000007. */
long long count_cuts(int n, const int* s) {
    long long mod = 1000000007;
    long long ways = 1;
    int* starts = (int*)malloc(n * sizeof(int));
    int* faster = (int*)malloc(n * sizeof(int));
    long long* sums = (long long*)calloc(n + 1, sizeof(long long));
    int top = 0, high = 0;
    for (int i = 0; i < n; i++) {
        while (high > 0 && s[faster[high - 1]] <= s[i]) high--;
        int wall = high == 0 ? -1 : faster[high - 1];
        faster[high++] = i;
        while (top > 0 && s[starts[top - 1]] > s[i]) top--;
        starts[top++] = i;
        sums[top] = (sums[top - 1] + ways) % mod;
        int lo = 0, hi = top;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (starts[mid] <= wall) lo = mid + 1;
            else hi = mid;
        }
        ways = (sums[top] - sums[lo] + mod) % mod;
    }
    free(starts); free(faster); free(sums);
    return ways;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* s = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &s[i]);
    printf("%lld\n", count_cuts(n, s));
    free(s);
    return 0;
}
