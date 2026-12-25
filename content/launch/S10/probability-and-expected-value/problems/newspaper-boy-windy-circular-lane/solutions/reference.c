#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static const long long MOD = 998244353;

static long long inverse(long long x) {
    long long a = x % MOD, b = MOD, u = 1, v = 0;
    while (b) {
        long long q = a / b;
        long long t = a - q * b;
        a = b;
        b = t;
        t = u - q * v;
        u = v;
        v = t;
    }
    return (u % MOD + MOD) % MOD;
}

static int by_value(const void* a, const void* b) {
    return *(const int*)a - *(const int*)b;
}

/* Returns the expected number of minutes modulo 998244353. */
long long delivery_time(int length, int start, int p, int m, const int* houses) {
    long long ratio = (100 - p) * inverse(p) % MOD;
    long long drift = 100 * inverse(2 * p - 100 + MOD) % MOD;
    long long* power = (long long*)malloc((length + 1) * sizeof(long long));
    power[0] = 1;
    for (int d = 1; d <= length; d++) power[d] = power[d - 1] * ratio % MOD;
    int* all = (int*)malloc((m + 1) * sizeof(int));
    for (int i = 0; i < m; i++) all[i] = houses[i];
    all[m] = start;
    qsort(all, m + 1, sizeof(int), by_value);
    int k = 0;
    for (int i = 0; i <= m; i++)
        if (k == 0 || all[i] != all[k - 1]) all[k++] = all[i];
    long long* table = (long long*)calloc(4 * k, sizeof(long long));
    long long *left = table, *right = table + k, *new_left = table + 2 * k, *new_right = table + 3 * k;
    for (int size = k - 1; size >= 1; size--) {
        for (int i = 0; i < k; i++) {
            int prev = (i + k - 1) % k, j = (i + size - 1) % k;
            long long span = (all[j] - all[i] + length) % length;
            long long before = (all[i] - all[prev] + length) % length;
            long long after = (all[(j + 1) % k] - all[j] + length) % length;
            long long whole = before + span + after;
            long long inv = inverse(1 - power[whole] + MOD);
            long long go_left = left[prev], go_right = right[i];
            long long a = before;
            long long front = (1 - power[a] + MOD) * inv % MOD;
            new_left[i] = ((whole * front - a + MOD) % MOD * drift + go_left + front * (go_right - go_left + MOD)) % MOD;
            a = before + span;
            front = (1 - power[a] + MOD) * inv % MOD;
            new_right[i] = ((whole * front - a + MOD) % MOD * drift + go_left + front * (go_right - go_left + MOD)) % MOD;
        }
        for (int i = 0; i < k; i++) {
            left[i] = new_left[i];
            right[i] = new_right[i];
        }
    }
    int at = 0;
    while (all[at] != start) at++;
    long long answer = left[at];
    free(all);
    free(power);
    free(table);
    return answer;
}

int main(void) {
    int length, start, p, m;
    if (scanf("%d %d %d %d", &length, &start, &p, &m) != 4) return 0;
    int* houses = (int*)malloc(m * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d", &houses[i]);
    printf("%lld\n", delivery_time(length, start, p, m, houses));
    free(houses);
    return 0;
}
