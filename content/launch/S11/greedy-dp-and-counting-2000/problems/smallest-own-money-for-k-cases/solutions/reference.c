#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { int fee, back; } Case;
static int by_rule(const void* p, const void* q) { const Case* a = p; const Case* b = q; int x = a->back < a->fee, y = b->back < b->fee; if (x != y) return x - y; if (!x) return (a->fee > b->fee) - (a->fee < b->fee); return (b->back > a->back) - (b->back < a->back); }
long long smallest_start(int n, int k, const int* f, const int* g) {
    Case* cases = (Case*)malloc(n * sizeof(Case));
    for (int i = 0; i < n; i++) cases[i] = (Case){f[i], g[i]};
    qsort(cases, n, sizeof(Case), by_rule);
    long long* dp = (long long*)malloc((k + 1) * sizeof(long long));
    for (int j = 1; j <= k; j++) dp[j] = 1LL << 60;
    dp[0] = 0;
    for (int i = n - 1; i >= 0; i--) {
        long long fee = cases[i].fee, back = cases[i].back;
        for (int j = k < n - i ? k : n - i; j >= 1; j--) {
            long long need = dp[j - 1] + fee - back;
            if (need < fee) need = fee;
            if (need < dp[j]) dp[j] = need;
        }
    }
    long long answer = dp[k];
    free(cases);
    free(dp);
    return answer;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* f = (int*)malloc(n * sizeof(int));
    int* g = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d", &f[i], &g[i]);
    printf("%lld\n", smallest_start(n, k, f, g));
    free(f);
    free(g);
    return 0;
}
