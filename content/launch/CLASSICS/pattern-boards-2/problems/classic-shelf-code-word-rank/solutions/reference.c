#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Return the position of word among all arrangements of its letters, modulo 1000000007. */
long long word_rank(const char* word) {
    const long long MOD = 1000000007;
    int n = (int)strlen(word);
    long long* inv = (long long*)calloc(n + 2, sizeof(long long));
    inv[1] = 1;
    for (int i = 2; i <= n; i++) inv[i] = (MOD - MOD / i) * inv[MOD % i] % MOD;
    int left[26] = {0};
    long long ways = 1;
    for (int i = 0; i < n; i++) {
        int c = word[i] - 'a';
        left[c]++;
        ways = ways * (i + 1) % MOD * inv[left[c]] % MOD;
    }
    long long rank = 1;
    for (int i = 0; i < n; i++) {
        int c = word[i] - 'a';
        int size = n - i;
        long long smaller = 0;
        for (int d = 0; d < c; d++) smaller += left[d];
        rank = (rank + ways * smaller % MOD * inv[size]) % MOD;
        ways = ways * left[c] % MOD * inv[size] % MOD;
        left[c]--;
    }
    free(inv);
    return rank;
}

static char word_buffer[100005];

int main(void) {
    if (scanf("%100004s", word_buffer) != 1) return 0;
    printf("%lld\n", word_rank(word_buffer));
    return 0;
}
