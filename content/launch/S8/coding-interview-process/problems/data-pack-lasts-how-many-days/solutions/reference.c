#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Check k is (l[k], x[k]). Write the answer of check k in answer[k]. */
void days_covered(int n, const int* used, int q, const int* l, const long long* x, int* answer) {
    long long* total = (long long*)calloc(n + 1, sizeof(long long));
    for (int i = 0; i < n; i++) total[i + 1] = total[i] + used[i];
    for (int k = 0; k < q; k++) {
        long long limit = total[l[k] - 1] + x[k];
        int lo = l[k] - 1, hi = n;
        while (lo < hi) {
            int mid = (lo + hi + 1) / 2;
            if (total[mid] <= limit) lo = mid;
            else hi = mid - 1;
        }
        answer[k] = lo - (l[k] - 1);
    }
    free(total);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* used = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &used[i]);
    int* l = (int*)malloc(q * sizeof(int));
    long long* x = (long long*)malloc(q * sizeof(long long));
    int* answer = (int*)malloc(q * sizeof(int));
    for (int k = 0; k < q; k++) scanf("%d %lld", &l[k], &x[k]);
    days_covered(n, used, q, l, x, answer);
    for (int k = 0; k < q; k++) printf("%d\n", answer[k]);
    return 0;
}
