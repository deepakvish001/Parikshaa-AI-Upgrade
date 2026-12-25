#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 998244353

long long power(long long b, long long e) {
    long long r = 1;
    for (; e > 0; e >>= 1, b = b * b % MOD)
        if (e & 1) r = r * b % MOD;
    return r;
}

void ntt(int* a, int n, int inverse) {
    int* w = (int*)malloc(n * sizeof(int));
    for (int h = 1; h < n; h *= 2) {
        long long step = power(3, (MOD - 1) / (2 * h)), cur = 1;
        if (inverse) step = power(step, MOD - 2);
        for (int j = 0; j < h; j++, cur = cur * step % MOD) w[h + j] = cur;
    }
    for (int k = 1; k < n; k *= 2) {
        int h = inverse ? k : n / (2 * k);
        for (int s = 0; s < n; s += 2 * h)
            for (int j = 0; j < h; j++) {
                int u = a[s + j], v = a[s + j + h];
                if (inverse) v = (long long)v * w[h + j] % MOD;
                int sum = u + v >= MOD ? u + v - MOD : u + v;
                int dif = u - v < 0 ? u - v + MOD : u - v;
                a[s + j] = sum;
                a[s + j + h] = inverse ? dif : (long long)dif * w[h + j] % MOD;
            }
    }
    free(w);
}

/* Returns a new array of na + nb - 1 values (mod MOD). */
int* multiply(const int* a, int na, const int* b, int nb) {
    int size = na + nb - 1, n = 1;
    while (n < size) n *= 2;
    int* x = (int*)calloc(n, sizeof(int));
    int* y = (int*)calloc(n, sizeof(int));
    for (int i = 0; i < na; i++) x[i] = a[i];
    for (int i = 0; i < nb; i++) y[i] = b[i];
    ntt(x, n, 0);
    ntt(y, n, 0);
    long long scale = power(n, MOD - 2);
    for (int i = 0; i < n; i++) x[i] = (long long)x[i] * y[i] % MOD * scale % MOD;
    ntt(x, n, 1);
    free(y);
    return x;
}

/* 0 is a smudged note. Writes the starts (from 1) into out and returns how many. */
int tune_starts(const int* song, int n, const int* tune, int m, int* out) {
    int* inSong = (int*)malloc(n * sizeof(int));
    int* songSq = (int*)malloc(n * sizeof(int));
    int* inTune = (int*)malloc(m * sizeof(int));
    int* flipped = (int*)malloc(m * sizeof(int));
    int* tuneSq = (int*)malloc(m * sizeof(int));
    for (int i = 0; i < n; i++) {
        inSong[i] = song[i] > 0;
        songSq[i] = song[i] * song[i];
    }
    for (int i = 0; i < m; i++) {
        flipped[i] = tune[m - 1 - i];
        inTune[i] = flipped[i] > 0;
        tuneSq[i] = flipped[i] * flipped[i];
    }
    int* both = multiply(inSong, n, inTune, m);
    int* songSum = multiply(song, n, inTune, m);
    int* tuneSum = multiply(inSong, n, flipped, m);
    int* sq1 = multiply(songSq, n, inTune, m);
    int* sq2 = multiply(inSong, n, tuneSq, m);
    int* cross = multiply(song, n, flipped, m);
    int found = 0;
    for (int s = 0; s <= n - m; s++) {
        int at = m - 1 + s;
        long long k = both[at];
        long long total = songSum[at] - tuneSum[at];
        long long squares = (long long)sq1[at] - 2LL * cross[at] + sq2[at];
        if (k * squares == total * total) out[found++] = s + 1;
    }
    free(inSong);
    free(songSq);
    free(inTune);
    free(flipped);
    free(tuneSq);
    free(both);
    free(songSum);
    free(tuneSum);
    free(sq1);
    free(sq2);
    free(cross);
    return found;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* song = (int*)malloc(n * sizeof(int));
    int* tune = (int*)malloc(m * sizeof(int));
    int* out = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &song[i]);
    for (int i = 0; i < m; i++) scanf("%d", &tune[i]);
    int found = tune_starts(song, n, tune, m, out);
    printf("%d\n", found);
    for (int i = 0; i < found; i++) printf("%d ", out[i]);
    if (found > 0) printf("\n");
    return 0;
}
