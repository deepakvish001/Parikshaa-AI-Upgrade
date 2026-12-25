#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long triangle(long long s) { return s < 0 ? 0 : (s + 1) * (s + 2) / 2; }

static long long at_most(long long s, long long w, long long h) {
    return triangle(s) - triangle(s - w) - triangle(s - h) + triangle(s - w - h);
}

long long count_plots(long long x, long long y, long long p, int e) {
    const long long M = 1000000007;
    static long long now[8][61], following[8][61];
    memset(now, 0, sizeof now);
    now[3][0] = 1; /* index = carry * 4 + fx * 2 + fy */
    while (x || y) {
        long long a = x % p, b = y % p;
        x /= p, y /= p;
        long long x0[3] = {0, a, a + 1}, w[3] = {a, 1, p - 1 - a};
        long long y0[3] = {0, b, b + 1}, h[3] = {b, 1, p - 1 - b};
        memset(following, 0, sizeof following);
        for (int state = 0; state < 8; state++) {
            int carry = state / 4, fx = state / 2 % 2, fy = state % 2;
            long long moves[8] = {0};
            for (int i = 0; i < 3; i++)
                for (int j = 0; j < 3; j++) {
                    if (!w[i] || !h[j]) continue;
                    long long stay = at_most(p - 1 - carry - x0[i] - y0[j], w[i], h[j]);
                    int nx = i == 1 ? fx : i == 0, ny = j == 1 ? fy : j == 0;
                    int low = nx * 2 + ny;
                    moves[low] = (moves[low] + stay) % M;
                    moves[4 + low] = (moves[4 + low] + w[i] * h[j] - stay) % M;
                }
            for (int key = 0; key < 8; key++) {
                int out = key / 4;
                for (int k = 0; k + out <= e; k++) following[key][k + out] = (following[key][k + out] + now[state][k] * moves[key]) % M;
            }
        }
        memcpy(now, following, sizeof now);
    }
    return (now[3][e] + now[7][e]) % M;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long x, y, p;
        int e;
        scanf("%lld %lld %lld %d", &x, &y, &p, &e);
        printf("%lld\n", count_plots(x, y, p, e));
    }
    return 0;
}
