#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 998244353LL
static long long power(long long b, long long e) {
    long long r = 1;
    for (; e > 0; e >>= 1, b = b * b % MOD)
        if (e & 1) r = r * b % MOD;
    return r;
}

/* box_a[c - 1] and box_b[c - 1] are the weights of colour c. Returns the expectation modulo MOD. */
long long expected_beads(int n, const int* pattern, int m, const int* box_a, const int* box_b) {
    const int* box[2] = {box_a, box_b};
    /* odds[s][c]: 1 / probability; coin[s][j]: what 1 coin becomes over j beads that start at box s */
    long long *odds[2], *coin[2];
    for (int s = 0; s < 2; s++) {
        odds[s] = (long long*)malloc(m * sizeof(long long));
        coin[s] = (long long*)malloc((n + 1) * sizeof(long long));
        long long total = 0;
        for (int c = 0; c < m; c++) total += box[s][c];
        for (int c = 0; c < m; c++) odds[s][c] = total * power(box[s][c], MOD - 2) % MOD;
        coin[s][0] = 1;
    }
    for (int i = 0; i < n; i++)
        for (int s = 0; s < 2; s++) coin[s][i + 1] = coin[s][i] * odds[(s + i) % 2][pattern[i] - 1] % MOD;
    int* link = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1, j = 0; i < n; i++) {
        while (j > 0 && pattern[i] != pattern[j]) j = link[j];
        if (pattern[i] == pattern[j]) j++;
        link[i + 1] = j;
    }
    /* money[last][start]: 0 is box A, 1 is box B */
    long long money[2][2] = {{0, 0}, {0, 0}};
    for (int j = n; j > 0; j = link[j])
        for (int last = 0; last < 2; last++) {
            int start = (last + j + 1) % 2;
            money[last][start] = (money[last][start] + coin[start][j]) % MOD;
        }
    /* x = P(last bead from A) = (players from A) - (players from B) */
    long long gain_a = (money[0][0] - money[0][1] + MOD) % MOD;
    long long gain_b = (money[1][0] - money[1][1] + MOD) % MOD;
    long long x = gain_b * power((1 - gain_a + gain_b + MOD) % MOD, MOD - 2) % MOD;
    long long last_a = (money[0][0] + money[0][1]) % MOD, last_b = (money[1][0] + money[1][1]) % MOD;
    for (int s = 0; s < 2; s++) {
        free(odds[s]);
        free(coin[s]);
    }
    free(link);
    return (x * last_a + (MOD + 1 - x) * last_b) % MOD;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* pattern = (int*)malloc(n * sizeof(int));
    int* box = (int*)malloc(2 * m * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &pattern[i]);
    for (int i = 0; i < 2 * m; i++) scanf("%d", &box[i]);
    printf("%lld\n", expected_beads(n, pattern, m, box, box + m));
    free(pattern);
    free(box);
    return 0;
}
