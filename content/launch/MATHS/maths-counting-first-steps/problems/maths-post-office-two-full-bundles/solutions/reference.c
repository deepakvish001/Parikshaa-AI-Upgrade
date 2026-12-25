#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int by_value(const void* a, const void* b) {
    int x = *(const int*)a, y = *(const int*)b;
    return (x > y) - (x < y);
}

/* Writes the answer (or -1) for queries[j] into answer[j]. */
void two_bundles(int k, int* c, int q, const int* queries, long long* answer) {
    qsort(c, k, sizeof(int), by_value);
    long long* prefix = (long long*)calloc(k + 1, sizeof(long long));
    for (int i = 0; i < k; i++) prefix[i + 1] = prefix[i] + c[i];
    for (int j = 0; j < q; j++) {
        int m = queries[j];
        if (k < 2 || c[k - 2] < m) {
            answer[j] = -1;
            continue;
        }
        int low = 0, high = k;
        while (low < high) {
            int mid = (low + high) / 2;
            if (c[mid] < m - 1) low = mid + 1;
            else high = mid;
        }
        long long others = prefix[low] + (long long)(k - low) * (m - 1);
        answer[j] = others - (m - 1) + c[k - 1] + 1;
    }
    free(prefix);
}

int main(void) {
    int k, q;
    if (scanf("%d %d", &k, &q) != 2) return 0;
    int* c = (int*)malloc(k * sizeof(int));
    int* queries = (int*)malloc(q * sizeof(int));
    long long* answer = (long long*)malloc(q * sizeof(long long));
    for (int i = 0; i < k; i++) scanf("%d", &c[i]);
    for (int i = 0; i < q; i++) scanf("%d", &queries[i]);
    two_bundles(k, c, q, queries, answer);
    for (int i = 0; i < q; i++) printf("%lld ", answer[i]);
    printf("\n");
    return 0;
}
