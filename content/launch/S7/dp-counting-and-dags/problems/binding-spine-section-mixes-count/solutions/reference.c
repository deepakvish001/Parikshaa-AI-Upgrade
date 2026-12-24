#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* t holds the thickness of each of the n kinds. Returns the number of mixes mod 1000000007. */
int count_mixes(int w, int n, const int* t) {
    long long* dp = (long long*)calloc(w + 1, sizeof(long long));
    dp[0] = 1;
    for (int i = 0; i < n; i++) {
        for (int x = t[i]; x <= w; x++) {
            dp[x] = (dp[x] + dp[x - t[i]]) % 1000000007;
        }
    }
    int answer = (int)dp[w];
    free(dp);
    return answer;
}

int main(void) {
    int w, n;
    if (scanf("%d %d", &w, &n) != 2) return 0;
    int t[105];
    for (int i = 0; i < n; i++) scanf("%d", &t[i]);
    printf("%d\n", count_mixes(w, n, t));
    return 0;
}
