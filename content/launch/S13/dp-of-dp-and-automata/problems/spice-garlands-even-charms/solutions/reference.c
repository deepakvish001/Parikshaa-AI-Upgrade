#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 1000000007LL

static long long pow_mod(long long a, long long e) {
    long long r = 1;
    for (a %= MOD; e > 0; e >>= 1, a = a * a % MOD) {
        if (e & 1) r = r * a % MOD;
    }
    return r;
}

static long long signed_blocks(int d, int size, const long long* rule, const long long* traces) {
    long long value[32] = {1};
    for (int bit = 30; bit >= 0; bit--) {
        if (d >> bit == 0) continue;
        long long square[64] = {0};
        int shift = d >> bit & 1;
        for (int i = 0; i < size; i++) {
            if (!value[i]) continue;
            for (int j = 0; j < size; j++) {
                square[i + j + shift] = (square[i + j + shift] + value[i] * value[j]) % MOD;
            }
        }
        for (int top = 2 * size - 1; top >= size; top--) {
            long long x = square[top];
            if (!x) continue;
            for (int i = 0; i < size; i++) {
                square[top - size + i] = (square[top - size + i] + x * rule[i]) % MOD;
            }
        }
        for (int i = 0; i < size; i++) value[i] = square[i];
    }
    long long sum = 0;
    for (int i = 0; i < size; i++) sum = (sum + value[i] * traces[i]) % MOD;
    return sum;
}

long long even_garlands(int n, int k, int p, char charms[][32]) {
    /* the automaton: state 0 is "nothing read", odd[s] = an odd number of charms ends in s */
    int child[32][26], odd[32] = {0}, size = 1;
    memset(child, -1, sizeof(child));
    for (int i = 0; i < p; i++) {
        int s = 0;
        for (const char* at = charms[i]; *at; at++) {
            int x = *at - 'a';
            if (child[s][x] < 0) child[s][x] = size++;
            s = child[s][x];
        }
        odd[s] ^= 1;
    }
    int back[32] = {0}, order[32] = {0}, filled = 1;
    for (int i = 0; i < filled; i++) {
        int s = order[i];
        for (int x = 0; x < k; x++) {
            int t = child[s][x];
            int other = s ? child[back[s]][x] : 0;
            if (t < 0) {
                child[s][x] = other;
            } else {
                back[t] = other;
                odd[t] ^= odd[other];
                order[filled++] = t;
            }
        }
    }

    static long long step[32][32], power[32][32], fresh[32][32];
    for (int s = 0; s < size; s++) {
        for (int x = 0; x < k; x++) {
            int t = child[s][x];
            step[s][t] = (step[s][t] + (odd[t] ? MOD - 1 : 1)) % MOD;
        }
    }

    /* traces of the first powers: even minus odd blocks of this length */
    long long traces[33] = {size};
    memcpy(power, step, sizeof(step));
    for (int i = 1; i <= size; i++) {
        long long sum = 0;
        for (int s = 0; s < size; s++) sum += power[s][s];
        traces[i] = sum % MOD;
        memset(fresh, 0, sizeof(fresh));
        for (int a = 0; a < size; a++) {
            for (int b = 0; b < size; b++) {
                if (!power[a][b]) continue;
                for (int c = 0; c < size; c++) {
                    fresh[a][c] = (fresh[a][c] + power[a][b] * step[b][c]) % MOD;
                }
            }
        }
        memcpy(power, fresh, sizeof(fresh));
    }

    /* Newton's identities: x^size = rule[0] + rule[1] x + ... + rule[size-1] x^(size-1) */
    long long part[33] = {1}, rule[32];
    for (int i = 1; i <= size; i++) {
        long long total = 0;
        for (int j = 1; j <= i; j++) {
            long long term = traces[j] * part[i - j] % MOD;
            total = (total + (j % 2 ? term : MOD - term)) % MOD;
        }
        part[i] = total * pow_mod(i, MOD - 2) % MOD;
        rule[size - i] = i % 2 ? part[i] : (MOD - part[i]) % MOD;
    }

    int primes[16], kinds = 0, rest = n;
    for (int q = 2; (long long)q * q <= rest; q++) {
        if (rest % q) continue;
        primes[kinds++] = q;
        while (rest % q == 0) rest /= q;
    }
    if (rest > 1) primes[kinds++] = rest;

    long long answer = 0;
    for (int d = 1; (long long)d * d <= n; d++) {
        if (n % d) continue;
        int blocks[2] = {d, n / d};
        for (int b = 0; b < (blocks[0] == blocks[1] ? 1 : 2); b++) {
            int times = n / blocks[b];
            long long turns = times;
            for (int i = 0; i < kinds; i++) {
                if (times % primes[i] == 0) turns -= turns / primes[i];
            }
            long long fixed = pow_mod(k, blocks[b]);
            if (times % 2 == 1) {
                fixed = (fixed + signed_blocks(blocks[b], size, rule, traces)) % MOD * ((MOD + 1) / 2) % MOD;
            }
            answer = (answer + turns * fixed) % MOD;
        }
    }
    return answer * pow_mod(n, MOD - 2) % MOD;
}

int main(void) {
    int n, k, p;
    static char charms[30][32];
    if (scanf("%d %d %d", &n, &k, &p) != 3) return 0;
    for (int i = 0; i < p; i++) {
        if (scanf("%31s", charms[i]) != 1) return 0;
    }
    printf("%lld\n", even_garlands(n, k, p, charms));
    return 0;
}
