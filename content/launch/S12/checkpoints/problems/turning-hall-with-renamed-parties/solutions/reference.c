#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* changes holds l, r, v for each of the q changes. Write d and t of change e into out[2e] and out[2e+1]. */
void hall_turns(int n, int c, const int* seats, int q, const int* changes, int* out) {
    int* diff = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) diff[i] = (seats[(i + 1) % n] - seats[i] + c) % c;
    int primes[20], count = 0, m = n;
    for (int p = 2; p * p <= m; p++)
        if (m % p == 0) {
            primes[count++] = p;
            while (m % p == 0) m /= p;
        }
    if (m > 1) primes[count++] = m;
    int lengths[40], k = 0;
    for (int i = 0; i < count; i++)
        for (int d = n; d % primes[i] == 0;) {
            d /= primes[i];
            int seen = 0;
            for (int j = 0; j < k; j++) seen |= lengths[j] == d;
            if (!seen) lengths[k++] = d;
        }
    int* bad = (int*)calloc(n + 1, sizeof(int));
    int* tree = (int*)calloc(n + 1, sizeof(int)); /* Fenwick over diff */
    for (int x = 0; x < k; x++) {
        int d = lengths[x];
        for (int i = 0; i < n; i++) bad[d] += diff[i] != diff[(i + d) % n];
    }
    for (int i = 1; i <= n; i++) {
        tree[i] += diff[i - 1];
        if (i + (i & -i) <= n) tree[i + (i & -i)] += tree[i];
    }
    for (int e = 0; e < q; e++) {
        int l = changes[3 * e], r = changes[3 * e + 1], v = changes[3 * e + 2];
        for (int side = 0; side < 2; side++) {
            int j = side == 0 ? (l - 2 + n) % n : r - 1;
            int step = side == 0 ? v : c - v;
            int old = diff[j], now = (old + step) % c;
            for (int x = 0; x < k; x++) {
                int d = lengths[x];
                int a = diff[(j + d) % n], b = diff[(j - d + n) % n];
                bad[d] += (a != now) - (a != old) + (b != now) - (b != old);
            }
            diff[j] = now;
            for (int i = j + 1; i <= n; i += i & -i) tree[i] += now - old;
        }
        int best = n;
        for (int i = 0; i < count; i++)
            for (int d = n; d % primes[i] == 0 && bad[d / primes[i]] == 0;) {
                d /= primes[i];
                best /= primes[i];
            }
        out[2 * e] = best;
        int t = 0;
        for (int i = best < n ? best : 0; i > 0; i &= i - 1) t += tree[i];
        out[2 * e + 1] = t % c;
    }
    free(diff);
    free(bad);
    free(tree);
}

int main(void) {
    int n, q, c;
    if (scanf("%d %d %d", &n, &q, &c) != 3) return 0;
    int* seats = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &seats[i]);
    int* changes = (int*)malloc(3 * q * sizeof(int));
    for (int i = 0; i < 3 * q; i++) scanf("%d", &changes[i]);
    int* out = (int*)malloc(2 * q * sizeof(int));
    hall_turns(n, c, seats, q, changes, out);
    for (int i = 0; i < q; i++) printf("%d %d\n", out[2 * i], out[2 * i + 1]);
    return 0;
}
