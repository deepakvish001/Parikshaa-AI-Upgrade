#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int up(const void* x, const void* y) {
    long long p = *(const long long*)x, q = *(const long long*)y;
    return p < q ? -1 : p > q ? 1 : 0;
}

/* write into answer[i] the count when guest i stays home */
void count_without(int n, const int* a, long long* answer) {
    const long long M = 1000000007;
    long long* order = (long long*)malloc(n * sizeof(long long));
    long long* after = (long long*)malloc((n + 1) * sizeof(long long));
    for (int i = 0; i < n; i++) order[i] = (long long)a[i] * 100000 + i;
    qsort(order, n, sizeof(long long), up);
    after[n] = 1;
    for (int p = n - 1; p >= 0; p--) {
        long long f = order[p] / 100000 - p + 1;
        after[p] = after[p + 1] * (f > 0 ? f : 0) % M;
    }
    long long before = 1;
    for (int p = 0; p < n; p++) {
        answer[order[p] % 100000] = before * after[p + 1] % M;
        long long f = order[p] / 100000 - p;
        before = before * (f > 0 ? f : 0) % M;
    }
    free(order);
    free(after);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    long long* answer = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    count_without(n, a, answer);
    for (int i = 0; i < n; i++) printf("%lld%c", answer[i], i + 1 < n ? ' ' : '\n');
    free(a);
    free(answer);
    return 0;
}
