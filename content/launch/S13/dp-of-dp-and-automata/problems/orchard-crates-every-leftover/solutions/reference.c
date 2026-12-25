#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 1000000007LL

long long flexible_rows(int m, long long n, int k, const int* sizes) {
    int full = (1 << m) - 1;
    long long many[20] = {0};
    for (int i = 0; i < k; i++) many[sizes[i] % m]++;

    /* all sets of leftovers that can appear, as bit masks */
    int* number = (int*)malloc(sizeof(int) << m);
    int* sets = (int*)malloc(sizeof(int) << m);
    int count = 1;
    for (int i = 0; i <= full; i++) number[i] = -1;
    number[1] = 0;
    sets[0] = 1;
    int room = 64;
    int (*after)[20] = malloc(room * sizeof(*after));
    for (int s = 0; s < count; s++) {
        int have = sets[s];
        if (s == room) {
            room *= 2;
            after = realloc(after, room * sizeof(*after));
        }
        for (int r = 0; r < 20; r++) after[s][r] = 0;
        for (int r = 0; r < m; r++) {
            if (!many[r]) continue;
            int grown = have | ((have << r | have >> (m - r)) & full);
            if (number[grown] < 0) {
                number[grown] = count;
                sets[count++] = grown;
            }
            after[s][r] = number[grown];
        }
    }

    /* the polynomial: a set with h * (its period) = m waits with the same number of types */
    long long poly[64] = {1};
    int order = 0;
    for (int h = 1; h <= m; h++) {
        if (m % h) continue;
        long long stay = 0;
        for (int r = 0; r < m; r++) {
            if (r * h % m == 0) stay += many[r];
        }
        for (int turn = 0; turn < m / h; turn++) {
            poly[order + 1] = 0;
            for (int i = order + 1; i >= 0; i--) {
                poly[i] = ((i ? poly[i - 1] : 0) + (MOD - stay) * poly[i]) % MOD;
            }
            order++;
        }
    }

    /* terms[j] is the answer for a row of j baskets */
    long long* ways = (long long*)malloc(count * sizeof(long long));
    long long* fresh = (long long*)malloc(count * sizeof(long long));
    long long terms[64];
    for (int s = 0; s < count; s++) ways[s] = sets[s] == full;
    for (int j = 0; j < order; j++) {
        terms[j] = ways[0];
        for (int s = 0; s < count; s++) {
            long long total = 0;
            for (int r = 0; r < m; r++) total += many[r] * ways[after[s][r]];
            fresh[s] = total % MOD;
        }
        long long* old = ways;
        ways = fresh;
        fresh = old;
    }

    /* x^n modulo the polynomial */
    long long power[64] = {1};
    for (int bit = 62; bit >= 0; bit--) {
        long long square[128] = {0};
        int shift = (int)(n >> bit & 1);
        for (int i = 0; i < order; i++) {
            for (int j = 0; j < order; j++) {
                square[i + j + shift] = (square[i + j + shift] + power[i] * power[j]) % MOD;
            }
        }
        for (int top = 2 * order - 1; top >= order; top--) {
            long long x = MOD - square[top];
            for (int i = 0; i < order; i++) {
                square[top - order + i] = (square[top - order + i] + x * poly[i]) % MOD;
            }
        }
        for (int i = 0; i < order; i++) power[i] = square[i];
    }
    long long answer = 0;
    for (int i = 0; i < order; i++) answer = (answer + power[i] * terms[i]) % MOD;
    free(number);
    free(sets);
    free(after);
    free(ways);
    free(fresh);
    return answer;
}

int main(void) {
    int m, k;
    long long n;
    if (scanf("%d %d %lld", &m, &k, &n) != 3) return 0;
    int* sizes = (int*)malloc(k * sizeof(int));
    for (int i = 0; i < k; i++) {
        if (scanf("%d", &sizes[i]) != 1) return 0;
    }
    printf("%lld\n", flexible_rows(m, n, k, sizes));
    free(sizes);
    return 0;
}
