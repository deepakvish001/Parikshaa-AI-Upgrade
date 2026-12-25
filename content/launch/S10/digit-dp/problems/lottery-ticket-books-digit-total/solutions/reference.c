#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int digit_sum(long long x) {
    int s = 0;
    for (; x; x /= 10) s += x % 10;
    return s;
}
/* Return how many s in 1..n start a book whose digit total is divisible by m. */
long long lucky_books(long long n, int k, int m) {
    static int low[1000], extra[1000], hist[500];
    static long long f[19][500], base[500], cnt[500];
    int window = 0;
    for (int i = 0; i < k; i++) window += digit_sum(i % 1000);
    for (int l = 0; l < 1000; l++) {
        low[l] = window;
        extra[l] = l + k > 1000 ? l + k - 1000 : 0;
        window += digit_sum((l + k) % 1000) - digit_sum(l);
    }
    f[0][0] = 1;
    for (int len = 0; len < 18; len++)
        for (int d = 0; d < 10; d++)
            for (int r = 0; r < m; r++) f[len + 1][(r + d) % m] += f[len][r];
    long long high = n / 1000, last = n % 1000, total = 0;
    long long p = 1;
    for (int t = 0; p - 1 < high; t++, p *= 10) {
        long long full = high / (10 * p), rem = high % (10 * p);
        memset(base, 0, sizeof(base));
        memset(cnt, 0, sizeof(cnt));
        memset(hist, 0, sizeof(hist));
        char text[24];
        sprintf(text, "%lld", full);
        int size = (int)strlen(text), prefix = 0;
        for (int i = 0; i < size; i++) {
            for (int v = 0; v < text[i] - '0'; v++)
                for (int r = 0; r < m; r++) base[(r + prefix + v) % m] += f[size - 1 - i][r];
            prefix += text[i] - '0';
        }
        int own = digit_sum(full);
        for (int d = 0; d < 9; d++) {
            int shift = d + 9 * t;
            for (int r = 0; r < m; r++) cnt[(r + shift) % m] += base[r];
            if (d * p + p - 1 < rem) cnt[(own + shift) % m] += 1;
        }
        int step = 1 - 9 * t;
        for (int l = 0; l < 1000; l++) hist[((low[l] + extra[l] * step) % m + m) % m]++;
        for (int r = 0; r < m; r++) total += cnt[r] * hist[(m - (long long)k * r % m) % m];
    }
    int now = digit_sum(high), after = digit_sum(high + 1);
    for (int l = 0; l <= last; l++)
        if (((k * now + low[l] + extra[l] * (after - now)) % m + m) % m == 0) total++;
    if (low[0] % m == 0) total--;
    return total;
}

int main(void) {
    long long n;
    int k, m;
    if (scanf("%lld %d %d", &n, &k, &m) != 3) return 0;
    printf("%lld\n", lucky_books(n, k, m));
    return 0;
}
