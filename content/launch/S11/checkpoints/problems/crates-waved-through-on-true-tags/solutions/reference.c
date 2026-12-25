#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* tags has n numbers. Returns the number of ways modulo 1000000007. */
int count_ways(int n, const int* tags) {
    const int mod = 1000000007;
    int size = 2 * n + 2;
    int* ways = (int*)calloc(size, sizeof(int));
    int start = n;
    ways[start] = 1;
    int total = 1;
    for (int i = 0; i < n; i++) {
        int tag = tags[i];
        int stay = start + tag < size ? ways[start + tag] : 0;
        start--;
        if (stay) ways[start + tag] = (ways[start + tag] + stay) % mod;
        total = (total + stay) % mod;
    }
    free(ways);
    return total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* tags = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &tags[i]);
    printf("%d\n", count_ways(n, tags));
    free(tags);
    return 0;
}
