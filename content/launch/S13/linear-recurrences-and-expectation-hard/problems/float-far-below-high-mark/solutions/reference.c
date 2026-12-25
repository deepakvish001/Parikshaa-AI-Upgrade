#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 998244353LL
static long long power(long long b, long long e) {
    long long r = 1;
    b = (b % MOD + MOD) % MOD;
    for (; e > 0; e >>= 1, b = b * b % MOD)
        if (e & 1) r = r * b % MOD;
    return r;
}

/* up[i], down[i] are the weights at mark i, for i = 1..n-1. Writes answer[s] for s = d..n-1. */
void minutes_until_alarm(int n, int d, const int* up, const int* down, long long* answer) {
    long long* fair = (long long*)calloc(n + 1, sizeof(long long));
    long long* fallen = (long long*)calloc(n + 1, sizeof(long long));
    long long step = 1, fall = 0, after = 0;
    fair[1] = 1;
    for (int i = 1; i < n; i++) {
        long long ratio = down[i] * power(up[i], MOD - 2) % MOD;
        step = step * ratio % MOD;
        fall = (ratio * (fall - 1) - 1) % MOD;
        fair[i + 1] = (fair[i] + step) % MOD;
        fallen[i + 1] = (fallen[i] + fall) % MOD;
    }
    for (int m = n - 1; m >= d; m--) {
        int low = m - d;
        long long top = (fair[m] - fair[low]) * power(fair[m + 1] - fair[low], MOD - 2) % MOD;
        long long mean = (fallen[m] - top * fallen[m + 1] % MOD - (1 - top) * fallen[low] % MOD) % MOD;
        after = ((mean + top * after) % MOD + MOD) % MOD;
        answer[m] = after;
    }
    free(fair);
    free(fallen);
}

int main(void) {
    int n, d;
    if (scanf("%d %d", &n, &d) != 2) return 0;
    int* up = (int*)calloc(n + 1, sizeof(int));
    int* down = (int*)calloc(n + 1, sizeof(int));
    long long* answer = (long long*)calloc(n + 1, sizeof(long long));
    for (int i = 1; i < n; i++) scanf("%d %d", &up[i], &down[i]);
    minutes_until_alarm(n, d, up, down, answer);
    for (int s = d; s < n; s++) printf("%lld ", answer[s]);
    printf("\n");
    free(up);
    free(down);
    free(answer);
    return 0;
}
