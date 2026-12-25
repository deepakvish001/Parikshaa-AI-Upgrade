#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* a holds the n requests in order. Returns the smallest opening cash. */
long long opening_cash(const int* a, int n) {
    long long* total = (long long*)calloc(n + 1, sizeof(long long));
    long long* after = (long long*)calloc(n + 1, sizeof(long long));
    for (int i = 0; i < n; i++) total[i + 1] = total[i] + a[i];
    after[n] = total[n];
    for (int i = n - 1; i >= 0; i--) after[i] = total[i] < after[i + 1] ? total[i] : after[i + 1];
    long long best = after[0], before = 0;
    for (int i = 1; i <= n; i++) {
        if (a[i - 1] < 0) {
            long long raised = after[i] - a[i - 1];
            long long low = before < raised ? before : raised;
            if (low > best) best = low;
        }
        if (total[i] < before) before = total[i];
    }
    free(total);
    free(after);
    return -best;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* a = (int*)calloc(n, sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%lld\n", opening_cash(a, n));
    free(a);
    return 0;
}
