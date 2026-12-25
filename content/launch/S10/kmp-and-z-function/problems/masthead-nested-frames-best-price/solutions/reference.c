#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* v[L - 1] is the price of length L. Returns the best total. */
long long best_price(const char* s, const long long* v) {
    int n = strlen(s);
    int* pi = (int*)calloc(n + 1, sizeof(int));
    long long* dp = (long long*)calloc(n + 1, sizeof(long long));
    long long* best = (long long*)calloc(n + 1, sizeof(long long));
    int k = 0, j = 0;
    for (int i = 1; i <= n; i++) {
        char ch = s[i - 1];
        if (i > 1) {
            while (k > 0 && s[k] != ch) k = pi[k];
            if (s[k] == ch) k++;
            pi[i] = k;
            while (j > 0 && s[j] != ch) j = pi[j];
            if (s[j] == ch) j++;
            while (2 * j > i) j = pi[j];
        }
        dp[i] = v[i - 1] + best[j];
        best[i] = dp[i] > best[pi[i]] ? dp[i] : best[pi[i]];
    }
    long long answer = dp[n];
    free(pi);
    free(dp);
    free(best);
    return answer;
}

static char S[50005];
static long long V[50005];

int main(void) {
    if (scanf("%50000s", S) != 1) return 0;
    int n = strlen(S);
    for (int i = 0; i < n; i++) scanf("%lld", &V[i]);
    printf("%lld\n", best_price(S, V));
    return 0;
}
