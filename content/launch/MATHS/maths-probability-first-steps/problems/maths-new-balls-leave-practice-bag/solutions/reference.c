#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define M 998244353LL

static long long power(long long base, long long exp) {
    long long result = 1;
    while (exp > 0) {
        if (exp & 1) result = result * base % M;
        base = base * base % M;
        exp >>= 1;
    }
    return result;
}

/* Return the chance of exactly s new balls out after k draws, modulo M. */
long long new_ball_chance(int n, int r, int k, int s) {
    if (s > k) return 0;
    long long* stay = (long long*)calloc(s + 1, sizeof(long long));
    long long* take = (long long*)calloc(s + 1, sizeof(long long));
    long long* dp = (long long*)calloc(s + 1, sizeof(long long));
    for (int x = 0; x <= s; x++) {
        long long inverse = power(n - x, M - 2);
        stay[x] = (n - r) * inverse % M;
        take[x] = (r - x) * inverse % M;
    }
    dp[0] = 1;
    for (int draw = 0; draw < k; draw++) {
        for (int x = s < draw + 1 ? s : draw + 1; x > 0; x--)
            dp[x] = (dp[x] * stay[x] + dp[x - 1] * take[x - 1]) % M;
        dp[0] = dp[0] * stay[0] % M;
    }
    long long answer = dp[s];
    free(stay);
    free(take);
    free(dp);
    return answer;
}

int main(void) {
    int n, r, k, s;
    if (scanf("%d %d %d %d", &n, &r, &k, &s) != 4) return 0;
    printf("%lld\n", new_ball_chance(n, r, k, s));
    return 0;
}
