#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* a, const void* b) {
    long long x = *(const long long*)a, y = *(const long long*)b;
    return (x > y) - (x < y);
}
/* parent[i], toll[i] are for spots 2..n. Returns the smallest budget. */
long long smallest_budget(int n, int k, const int* parent, const int* toll) {
    long long* total = (long long*)calloc(n + 1, sizeof(long long));
    long long* cost = (long long*)calloc(n + 1, sizeof(long long));
    int* biggest = (int*)calloc(n + 1, sizeof(int));
    for (int i = 2; i <= n; i++) {
        int p = parent[i];
        total[i] = total[p] + toll[i];
        biggest[i] = biggest[p] > toll[i] ? biggest[p] : toll[i];
        cost[i] = total[i] - biggest[i];
    }
    qsort(cost + 1, n, sizeof(long long), by_value);
    long long answer = cost[k];
    free(total);
    free(cost);
    free(biggest);
    return answer;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* parent = (int*)calloc(n + 1, sizeof(int));
    int* toll = (int*)calloc(n + 1, sizeof(int));
    for (int i = 2; i <= n; i++) scanf("%d %d", &parent[i], &toll[i]);
    printf("%lld\n", smallest_budget(n, k, parent, toll));
    free(parent);
    free(toll);
    return 0;
}
