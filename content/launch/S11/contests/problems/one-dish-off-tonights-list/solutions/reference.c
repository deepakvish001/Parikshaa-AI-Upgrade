#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* parent[i], length[i] describe the cable above dish i. Returns the total and writes the dish. */
long long best_drop(int n, const int* parent, const long long* length, int k, const int* listed, int* removed) {
    long long* count = (long long*)calloc(n + 1, sizeof(long long));
    long long* owner = (long long*)calloc(n + 1, sizeof(long long));
    long long* saved = (long long*)calloc(n + 1, sizeof(long long));
    for (int i = 0; i < k; i++) {
        count[listed[i]] += 1;
        owner[listed[i]] += listed[i];
    }
    long long total = 0;
    for (int v = n; v > 1; v--) {
        if (count[v] == 0) continue;
        total += length[v];
        if (count[v] == 1) saved[owner[v]] += length[v];
        count[parent[v]] += count[v];
        owner[parent[v]] += owner[v];
    }
    int dish = listed[0];
    for (int i = 0; i < k; i++) {
        int d = listed[i];
        if (saved[d] > saved[dish] || (saved[d] == saved[dish] && d < dish)) dish = d;
    }
    long long result = total - saved[dish];
    *removed = dish;
    free(count);
    free(owner);
    free(saved);
    return result;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* parent = (int*)calloc(n + 1, sizeof(int));
    long long* length = (long long*)calloc(n + 1, sizeof(long long));
    int* listed = (int*)calloc(k, sizeof(int));
    for (int i = 2; i <= n; i++) scanf("%d", &parent[i]);
    for (int i = 2; i <= n; i++) scanf("%lld", &length[i]);
    for (int i = 0; i < k; i++) scanf("%d", &listed[i]);
    int dish;
    long long total = best_drop(n, parent, length, k, listed, &dish);
    printf("%lld %d\n", total, dish);
    return 0;
}
