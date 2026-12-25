#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* h rows, w columns, k dyes. Returns the number of valid backdrops, mod 1000000007. */
long long paint_backdrops(int h, int w, int k) {
    const long long mod = 1000000007;
    static long long one[1 << 21], two[1 << 21];
    static char seen[1 << 21];
    static int first[1 << 15], second[1 << 15];
    long long* val = one;
    long long* nval = two;
    int* live = first;
    int* nlive = second;
    int size = 1;
    val[0] = 1;
    for (int j = 0; j < w; j++) {
        for (int i = 0; i < h; i++) {
            int count = 0;
            for (int at = 0; at < size; at++) {
                int code = live[at];
                long long v = val[code];
                val[code] = 0;
                int s[7], used = 0;
                for (int x = 0; x <= h; x++) {
                    s[x] = (code >> (3 * x)) & 7;
                    if (s[x] > used) used = s[x];
                }
                int diag = s[0], same = s[i + 1], up = i ? s[i] : 0;
                for (int d = 1; d <= used + 1; d++) {
                    long long weight = d <= used ? 1 : k - used;
                    if (weight <= 0 || d == same || (i && d == up)) continue;
                    if (i && same && d != diag && d != up && d != same && diag != up && diag != same && up != same) continue;
                    int after[7], name[9] = {0}, names = 0, next = 0;
                    after[0] = i < h - 1 ? same : 0;
                    for (int x = 1; x <= h; x++) after[x] = s[x];
                    after[i + 1] = d;
                    for (int x = 0; x <= h; x++) {
                        int c = after[x];
                        if (c && !name[c]) name[c] = ++names;
                        next |= name[c] << (3 * x);
                    }
                    if (!seen[next]) {
                        seen[next] = 1;
                        nlive[count++] = next;
                    }
                    nval[next] = (nval[next] + v * weight) % mod;
                }
            }
            for (int at = 0; at < count; at++) seen[nlive[at]] = 0;
            long long* t = val; val = nval; nval = t;
            int* u = live; live = nlive; nlive = u;
            size = count;
        }
    }
    long long total = 0;
    for (int at = 0; at < size; at++) total = (total + val[live[at]]) % mod;
    return total;
}

int main(void) {
    int h, w, k;
    if (scanf("%d %d %d", &h, &w, &k) != 3) return 0;
    printf("%lld\n", paint_backdrops(h, w, k));
    return 0;
}
