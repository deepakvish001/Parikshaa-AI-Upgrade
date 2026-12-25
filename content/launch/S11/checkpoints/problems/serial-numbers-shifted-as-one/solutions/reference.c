#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* p is the roster, t the log. Returns the count and writes the smallest start (from 1). */
int hidden_roster(int m, int n, const int* p, const int* t, int* start) {
    const long long mod = 2147483647;
    static int power[2][1000001];
    srand((unsigned)time(NULL));
    for (int k = 0; k < 2; k++) {
        long long z = 2 + (((long long)rand() << 16) ^ rand()) % (mod - 3);
        power[k][0] = 1;
        for (int i = 1; i <= 1000000; i++) power[k][i] = (long long)power[k][i - 1] * z % mod;
    }
    long long want[2] = {0, 0}, have[2] = {0, 0}, target = 0, sum = 0;
    for (int i = 0; i < m; i++) {
        target += p[i];
        for (int k = 0; k < 2; k++) want[k] = (want[k] + power[k][p[i]]) % mod;
    }
    int total = 0, first = 0;
    for (int i = 0; i < n; i++) {
        sum += t[i];
        for (int k = 0; k < 2; k++) have[k] = (have[k] + power[k][t[i]]) % mod;
        if (i >= m) {
            sum -= t[i - m];
            for (int k = 0; k < 2; k++) have[k] = (have[k] - power[k][t[i - m]] + mod) % mod;
        }
        if (i >= m - 1 && (sum - target) % m == 0) {
            long long d = (sum - target) / m;
            int ok = 1;
            for (int k = 0; k < 2; k++) {
                if (d >= 0) ok = ok && have[k] == want[k] * power[k][d] % mod;
                else ok = ok && have[k] * power[k][-d] % mod == want[k];
            }
            if (ok) {
                total++;
                if (first == 0) first = i - m + 2;
            }
        }
    }
    *start = first;
    return total;
}

int main(void) {
    int m, n;
    if (scanf("%d %d", &m, &n) != 2) return 0;
    int* p = (int*)malloc(sizeof(int) * m);
    int* t = (int*)malloc(sizeof(int) * n);
    for (int i = 0; i < m; i++) scanf("%d", &p[i]);
    for (int i = 0; i < n; i++) scanf("%d", &t[i]);
    int start;
    int total = hidden_roster(m, n, p, t, &start);
    printf("%d %d\n", total, start);
    free(p);
    free(t);
    return 0;
}
