#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the expected number of further spins, modulo 10^9 + 7. */
long long spins_left(int k, const char* w, const char* h) {
    const long long mod = 1000000007;
    int m = strlen(w), n = strlen(h);
    int* pi = (int*)calloc(m + 1, sizeof(int));
    int j = 0;
    for (int i = 1; i < m; i++) {
        while (j > 0 && w[i] != w[j]) j = pi[j];
        if (w[i] == w[j]) j++;
        pi[i + 1] = j;
    }
    j = 0;
    for (int i = 0; i < n; i++) {
        while (j > 0 && h[i] != w[j]) j = pi[j];
        if (h[i] == w[j]) j++;
        if (j == m) {
            free(pi);
            return 0;
        }
    }
    long long* value = (long long*)calloc(m + 1, sizeof(long long));
    long long power = 1;
    for (int x = 1; x <= m; x++) {
        power = power * k % mod;
        value[x] = (power + value[pi[x]]) % mod;
    }
    long long answer = (value[m] - value[j] + mod) % mod;
    free(value);
    free(pi);
    return answer;
}

static char W[100005], H[100005];

int main(void) {
    int k;
    if (scanf("%d %100000s %100000s", &k, W, H) != 3) return 0;
    if (strcmp(H, "-") == 0) H[0] = '\0';
    printf("%lld\n", spins_left(k, W, H));
    return 0;
}
