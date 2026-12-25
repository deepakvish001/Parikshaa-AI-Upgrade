#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the number of search trees on n books, modulo 1000000007. */
int count_shapes(int n) {
    const long long M = 1000000007LL;
    long long* ways = (long long*)calloc((size_t)n + 1, sizeof(long long));
    ways[0] = 1;
    for (int size = 1; size <= n; size++) {
        long long total = 0;
        for (int l = 0; l < size; l++) total = (total + ways[l] * ways[size - 1 - l]) % M;
        ways[size] = total;
    }
    int answer = (int)ways[n];
    free(ways);
    return answer;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    printf("%d\n", count_shapes(n));
    return 0;
}
