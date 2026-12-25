#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Return the smallest starting cash when at most one person may move to the front. */
long long smallest_cash(int n, const long long* x) {
    long long* total = (long long*)calloc(n + 1, sizeof(long long));
    long long* after = (long long*)calloc(n + 1, sizeof(long long));
    for (int i = 0; i < n; i++) total[i + 1] = total[i] + x[i];
    after[n] = total[n];
    for (int i = n - 1; i >= 0; i--) after[i] = total[i] < after[i + 1] ? total[i] : after[i + 1];
    long long best = after[0], before = 0;
    for (int j = 1; j <= n; j++) {
        long long low = x[j - 1] + before < after[j] ? x[j - 1] + before : after[j];
        if (low > best) best = low;
        if (total[j] < before) before = total[j];
    }
    free(total);
    free(after);
    return best < 0 ? -best : 0;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long* x = (long long*)calloc(n, sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld", &x[i]);
    printf("%lld\n", smallest_cash(n, x));
    free(x);
    return 0;
}
