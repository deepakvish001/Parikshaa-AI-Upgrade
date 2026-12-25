#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 998244353LL

typedef struct {
    int u, v, copper;
} Rod;
static long long power(long long b, long long e) {
    long long r = 1;
    for (; e > 0; e >>= 1, b = b * b % MOD)
        if (e & 1) r = r * b % MOD;
    return r;
}

/* The sum over all frames of weight^(number of copper rods). */
static long long weighted_frames(int n, int d, int m, const Rod* rods, long long weight) {
    int size = n - 1, width = 2 * d + 1; /* the last atom is left out */
    /* band[r * width + j - r + d] is the entry (r, j) */
    long long* band = (long long*)calloc((size_t)n * width, sizeof(long long));
    for (int i = 0; i < m; i++) {
        int u = rods[i].u - 1, v = rods[i].v - 1;
        long long w = rods[i].copper ? weight : 1;
        long long* a = band + (size_t)u * width + d;
        long long* b = band + (size_t)v * width + d;
        a[0] = (a[0] + w) % MOD;
        b[0] = (b[0] + w) % MOD;
        if (v < size) {
            a[v - u] = (a[v - u] + MOD - w) % MOD;
            b[u - v] = (b[u - v] + MOD - w) % MOD;
        }
    }
    /* rows that can still have a number in the current column, all cut to start there */
    long long* active[20];
    int rows = 0;
    for (int r = 0; r < d && r < size; r++) {
        long long* row = band + (size_t)r * width;
        for (int j = 0; j < width; j++) row[j] = j + d - r < width ? row[j + d - r] : 0;
        active[rows++] = row;
    }
    long long result = 1;
    for (int col = 0; col < size; col++) {
        if (col + d < size) active[rows++] = band + (size_t)(col + d) * width;
        int at = 0;
        while (at < rows && active[at][0] == 0) at++;
        if (at == rows) {
            result = 0;
            break;
        }
        long long* top = active[at];
        if (at > 0) {
            active[at] = active[0];
            result = (MOD - result) % MOD;
        }
        rows--;
        for (int i = 0; i < rows; i++) active[i] = active[i + 1];
        long long inverse = power(top[0], MOD - 2);
        for (int i = 0; i < rows; i++) {
            long long* row = active[i];
            long long f = MOD - row[0] * inverse % MOD;
            for (int j = 1; j < width; j++) row[j - 1] = (row[j] + f * top[j]) % MOD;
            row[width - 1] = 0;
        }
        result = result * top[0] % MOD;
    }
    free(band);
    return result;
}

/* Returns the number of frames with an even number of copper rods, modulo MOD. */
long long even_copper_frames(int n, int d, int m, const Rod* rods) {
    long long all = weighted_frames(n, d, m, rods, 1), signed_sum = weighted_frames(n, d, m, rods, MOD - 1);
    return (all + signed_sum) % MOD * ((MOD + 1) / 2) % MOD;
}

int main(void) {
    int n, m, d;
    if (scanf("%d %d %d", &n, &m, &d) != 3) return 0;
    Rod* rods = (Rod*)malloc((m + 1) * sizeof(Rod));
    for (int i = 0; i < m; i++) scanf("%d %d %d", &rods[i].u, &rods[i].v, &rods[i].copper);
    printf("%lld\n", even_copper_frames(n, d, m, rods));
    free(rods);
    return 0;
}
