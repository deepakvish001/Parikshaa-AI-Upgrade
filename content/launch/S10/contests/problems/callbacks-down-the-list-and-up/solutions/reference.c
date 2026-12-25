#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int cmp_key(const void* x, const void* y) {
    long long p = *(const long long*)x, q = *(const long long*)y;
    return (p > q) - (p < q);
}

/* a[i] calls close the complaint of customer i + 1. Write the closing call of each into done. */
void closing_call(int n, const int* a, long long* done) {
    int* tree = (int*)calloc(n + 1, sizeof(int));
    long long* key = (long long*)malloc(n * sizeof(long long));
    for (int i = 1; i <= n; i++) tree[i] = i & -i;
    for (int i = 0; i < n; i++) key[i] = (long long)a[i] * n + i;
    qsort(key, n, sizeof(long long), cmp_key);
    long long closed_sum = 0;
    int at = 0;
    while (at < n) {
        long long v = key[at] / n;
        int end = at;
        while (end < n && key[end] / n == v) end++;
        int alive = n - at;
        long long before = closed_sum + alive * (v - 1);
        for (int t = at; t < end; t++) {
            int i = (int)(key[t] % n);
            int left = 0;
            for (int x = i + 1; x; x &= x - 1) left += tree[x];
            done[i] = before + (v % 2 == 1 ? left : alive - left + 1);
        }
        for (int t = at; t < end; t++)
            for (int x = (int)(key[t] % n) + 1; x <= n; x += x & -x) tree[x]--;
        closed_sum += v * (end - at);
        at = end;
    }
    free(tree);
    free(key);
}

static int values[50005];
static long long answers[50005];

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) if (scanf("%d", &values[i]) != 1) return 0;
    closing_call(n, values, answers);
    for (int i = 0; i < n; i++) printf("%lld ", answers[i]);
    printf("\n");
    return 0;
}
