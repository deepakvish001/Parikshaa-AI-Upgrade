#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 1000000007LL

/* state has 0 and 1, note has 0, 1 and ?. Returns the total number of moves modulo MOD. */
long long total_moves(const char* state, const char* note) {
    int n = (int)strlen(state);
    /* bits of the place, choices below each bit, their sums when the bit is 0 or 1, the place itself */
    int* bits = (int*)calloc(n + 1, sizeof(int));
    long long* power = (long long*)calloc(n + 1, sizeof(long long));
    long long* ways = (long long*)calloc(n + 1, sizeof(long long));
    long long* here = (long long*)calloc(n + 1, sizeof(long long));
    long long* low0 = (long long*)calloc(n + 1, sizeof(long long));
    long long* low1 = (long long*)calloc(n + 1, sizeof(long long));
    int carry = 0;
    for (int i = n - 1; i >= 0; i--) {
        if (state[i] == '1') carry ^= 1;
        bits[i] = carry;
    }
    power[0] = ways[0] = 1;
    for (int i = 0; i < n; i++) {
        power[i + 1] = power[i] * 2 % MOD;
        here[i + 1] = (here[i] + bits[i] * power[i]) % MOD;
        long long zero = low0[i], one = (low1[i] + power[i] * ways[i]) % MOD;
        ways[i + 1] = ways[i];
        if (note[i] == '?') {
            ways[i + 1] = ways[i] * 2 % MOD;
            low0[i + 1] = low1[i + 1] = (zero + one) % MOD;
        } else {
            low0[i + 1] = note[i] == '1' ? one : zero;
            low1[i + 1] = note[i] == '1' ? zero : one;
        }
    }
    long long total = 0;
    for (int i = n - 1; i >= 0; i--) {
        int clash = note[i] != '?' && note[i] != state[i];
        if (clash || note[i] == '?') {
            long long mine = here[i + 1] * ways[i] % MOD;
            if (bits[i] == 0) total += (low1[i] + power[i] * ways[i]) % MOD - mine;
            else total += mine - low0[i];
        }
        if (clash) break;
    }
    free(bits);
    free(power);
    free(ways);
    free(here);
    free(low0);
    free(low1);
    total %= MOD;
    return total < 0 ? total + MOD : total;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    static char state[200005], note[200005];
    while (t--) {
        if (scanf("%200001s %200001s", state, note) != 2) return 0;
        printf("%lld\n", total_moves(state, note));
    }
    return 0;
}
