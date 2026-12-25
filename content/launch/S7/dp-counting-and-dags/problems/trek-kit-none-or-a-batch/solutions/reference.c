#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* kind i: weight s[i], take 0 or lo[i]..hi[i] pieces. Returns the loads of weight w mod 1000000007. */
int count_loads(int w, int n, const int* s, const int* lo, const int* hi) {
    const long long mod = 1000000007;
    long long* dp = (long long*)calloc(w + 1, sizeof(long long));
    long long* run = (long long*)calloc(w + 1, sizeof(long long));
    dp[0] = 1;
    for (int i = 0; i < n; i++) {
        for (int x = 0; x <= w; x++) run[x] = x >= s[i] ? (dp[x] + run[x - s[i]]) % mod : dp[x];
        long long near = 1LL * lo[i] * s[i], far = (hi[i] + 1LL) * s[i];
        for (long long x = near; x <= w; x++) {
            long long block = run[x - near] - (x >= far ? run[x - far] : 0);
            dp[x] = ((dp[x] + block) % mod + mod) % mod;
        }
    }
    int answer = (int)dp[w];
    free(dp);
    free(run);
    return answer;
}

int main(void) {
    int n, w;
    if (scanf("%d %d", &n, &w) != 2) return 0;
    int s[105], lo[105], hi[105];
    for (int i = 0; i < n; i++) scanf("%d %d %d", &s[i], &lo[i], &hi[i]);
    printf("%d\n", count_loads(w, n, s, lo, hi));
    return 0;
}
