#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* a, const void* b) { return *(const int*)a - *(const int*)b; }
/* s: the garland, lim: 26 limits, cost: one cost per flower. Returns the smallest total cost. */
long long trim_cost(const char* s, const int* lim, const int* cost) {
    int n = strlen(s), m = 0, start = 0;
    long long total = 0;
    int* rest = (int*)malloc(n * sizeof(int));
    int* block = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) {
        if (lim[s[i] - 'a'] == 0) total += cost[i];
        else rest[m++] = i;
    }
    while (start < m) {
        int end = start;
        while (end < m && s[rest[end]] == s[rest[start]]) end++;
        int extra = end - start - lim[s[rest[start]] - 'a'];
        if (extra > 0) {
            for (int k = start; k < end; k++) block[k - start] = cost[rest[k]];
            qsort(block, end - start, sizeof(int), by_value);
            for (int k = 0; k < extra; k++) total += block[k];
        }
        start = end;
    }
    free(rest);
    free(block);
    return total;
}

int main(void) {
    static char s[100005];
    int lim[26];
    if (scanf("%100000s", s) != 1) return 0;
    for (int i = 0; i < 26; i++) scanf("%d", &lim[i]);
    int n = strlen(s);
    int* cost = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &cost[i]);
    printf("%lld\n", trim_cost(s, lim, cost));
    free(cost);
    return 0;
}
