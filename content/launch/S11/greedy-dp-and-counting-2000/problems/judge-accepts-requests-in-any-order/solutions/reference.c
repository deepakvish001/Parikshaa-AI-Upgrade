#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long starts[303][303], ends_[303][303], inside[303][303], best[303][303];

long long total_held(int T, int n, const int* l, const int* r) {
    const long long mod = 1000000007;
    long long* inverse = (long long*)malloc((n + 1) * sizeof(long long));
    inverse[1] = 1;
    for (int i = 2; i <= n; i++) inverse[i] = (mod - mod / i) * inverse[mod % i] % mod;
    for (int i = 0; i < n; i++) {
        starts[l[i]][r[i]]++;
        ends_[r[i]][l[i]]++;
    }
    for (int x = 1; x <= T; x++) {
        for (int y = 1; y <= T; y++) starts[x][y] += starts[x][y - 1];
        for (int y = T; y >= 1; y--) ends_[x][y] += ends_[x][y + 1];
    }
    for (int x = T; x >= 1; x--)
        for (int y = 1; y <= T; y++) inside[x][y] = inside[x + 1][y] + starts[x][y];
    for (int len = 1; len <= T; len++) {
        for (int L = 1; L + len - 1 <= T; L++) {
            int R = L + len - 1;
            long long total = inside[L][R], value = 0;
            if (total) {
                long long sum = 0;
                for (int x = L; x <= R; x++) sum = (sum + best[L][x - 1] * starts[x][R] + best[x + 1][R] * ends_[x][L]) % mod;
                value = (1 + sum * inverse[total]) % mod;
            }
            best[L][R] = value;
        }
    }
    free(inverse);
    long long answer = best[1][T];
    for (int i = 2; i <= n; i++) answer = answer * i % mod;
    return answer;
}

int main(void) {
    int T, n;
    if (scanf("%d %d", &T, &n) != 2) return 0;
    int* l = (int*)malloc(n * sizeof(int));
    int* r = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d", &l[i], &r[i]);
    printf("%lld\n", total_held(T, n, l, r));
    free(l);
    free(r);
    return 0;
}
