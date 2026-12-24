#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int larger_first(const void* a, const void* b) {
    long long x = *(const long long*)a, y = *(const long long*)b;
    return (x < y) - (x > y);
}

long long longest_wet(int n, int k, const int* parent, const int* len) {
    long long* best = (long long*)calloc(n + 1, sizeof(long long));
    long long* chains = (long long*)calloc(n + 1, sizeof(long long));
    int size = 0;
    for (int i = n; i > 1; i--) {
        int p = parent[i];
        long long reach = best[i] + len[i];
        if (reach > best[p]) {
            long long old = best[p];
            best[p] = reach;
            reach = old;
        }
        if (reach > 0) chains[size++] = reach;
    }
    chains[size++] = best[1];
    qsort(chains, size, sizeof(long long), larger_first);
    long long total = 0;
    for (int i = 0; i < k && i < size; i++) total += chains[i];
    free(best);
    free(chains);
    return total;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* parent = (int*)calloc(n + 1, sizeof(int));
    int* len = (int*)calloc(n + 1, sizeof(int));
    for (int i = 2; i <= n; i++) if (scanf("%d", &parent[i]) != 1) return 0;
    for (int i = 2; i <= n; i++) if (scanf("%d", &len[i]) != 1) return 0;
    printf("%lld\n", longest_wet(n, k, parent, len));
    free(parent);
    free(len);
    return 0;
}
