#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define M 998244353LL

static long long power(long long base, long long e) {
    long long result = 1;
    while (e) {
        if (e & 1) result = result * base % M;
        base = base * base % M;
        e >>= 1;
    }
    return result;
}

/* a, b, h are indexed from 1, junctions from 0. Writes the value of every junction mod 998244353 into answer. */
void ride_minutes(int n, int k, const int* junctions, const int* a, const int* b, const int* h, long long* answer) {
    long long inverse = power(100, M - 2);
    int* number = (int*)calloc(n + 1, sizeof(int));
    for (int m = 0; m < k; m++) number[junctions[m]] = m + 1;
    long long after[31] = {0}, here[31], table[30][31];
    after[0] = 1;
    int made = 0, i = junctions[0];
    for (int step = 0; step < n; step++) {
        i = i > 1 ? i - 1 : n;
        long long go = a[i] * inverse % M;
        for (int c = 0; c <= k; c++) here[c] = after[c] * go % M;
        here[h[i] - 1] = (here[h[i] - 1] + b[i] * inverse) % M;
        here[k] = (here[k] + 1) % M;
        int m = number[i] - 1;
        if (m < 0) {
            for (int c = 0; c <= k; c++) after[c] = here[c];
        } else {
            for (int c = 0; c < k; c++) table[made][c] = (M - here[c]) % M;
            table[made][k] = here[k];
            table[made][m] = (table[made][m] + 1) % M;
            made++;
            for (int c = 0; c <= k; c++) after[c] = 0;
            after[m] = 1;
        }
    }
    for (int c = 0; c < k; c++) {
        int p = c;
        while (table[p][c] == 0) p++;
        for (int x = 0; x <= k; x++) {
            long long t = table[c][x];
            table[c][x] = table[p][x];
            table[p][x] = t;
        }
        long long scale = power(table[c][c], M - 2);
        for (int x = 0; x <= k; x++) table[c][x] = table[c][x] * scale % M;
        for (int r = 0; r < k; r++) {
            long long f = table[r][c];
            if (r == c || f == 0) continue;
            for (int x = 0; x <= k; x++) table[r][x] = (table[r][x] - f * table[c][x] % M + M) % M;
        }
    }
    for (int c = 0; c < k; c++) answer[c] = table[c][k];
    free(number);
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int junctions[30];
    long long answer[30];
    int* a = (int*)calloc(n + 1, sizeof(int));
    int* b = (int*)calloc(n + 1, sizeof(int));
    int* h = (int*)calloc(n + 1, sizeof(int));
    for (int m = 0; m < k; m++) scanf("%d", &junctions[m]);
    for (int i = 1; i <= n; i++) scanf("%d %d %d", &a[i], &b[i], &h[i]);
    ride_minutes(n, k, junctions, a, b, h, answer);
    for (int m = 0; m < k; m++) printf("%lld ", answer[m]);
    printf("\n");
    free(a);
    free(b);
    free(h);
    return 0;
}
