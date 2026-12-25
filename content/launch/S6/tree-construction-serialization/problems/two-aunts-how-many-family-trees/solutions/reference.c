#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the number of trees modulo 1000000007. */
long long count_families(int n, const int* first, const int* last) {
    int* where = (int*)calloc(n + 1, sizeof(int));
    for (int i = 0; i < n; i++) where[last[i]] = i;
    long long ways = 1;
    for (int i = 0; i + 1 < n; i++) {
        int p = first[i], after = where[first[i + 1]] + 1;
        if (after < n && last[after] == p) ways = ways * 2 % 1000000007;
    }
    free(where);
    return ways;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* first = (int*)malloc(n * sizeof(int));
    int* last = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &first[i]);
    for (int i = 0; i < n; i++) scanf("%d", &last[i]);
    printf("%lld\n", count_families(n, first, last));
    free(first);
    free(last);
    return 0;
}
