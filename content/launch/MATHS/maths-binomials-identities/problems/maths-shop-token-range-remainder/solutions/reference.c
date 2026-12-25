#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int ch[1000][1000], up_[1000][1000];

static int prefix(int p, long long n, long long k) {
    if (k < 0) return 0;
    int as[64], bs[64], len = 0;
    while (n > 0) {
        as[len] = (int)(n % p);
        bs[len++] = (int)(k % p);
        n /= p;
        k /= p;
    }
    int total = 1, term = 1;
    for (int i = len - 1; i >= 0; i--) {
        int a = as[i], b = bs[i];
        total = (((total - term + p) % p) * up_[a][p - 1] + term * up_[a][b]) % p;
        term = term * ch[a][b] % p;
    }
    return total;
}

/* queries holds q triples n, A, B. Writes the q sums modulo p into answers. */
void range_choices(int p, int q, const long long* queries, int* answers) {
    for (int a = 0; a < p; a++) {
        ch[a][0] = 1;
        for (int b = 1; b <= a; b++) ch[a][b] = (ch[a - 1][b - 1] + ch[a - 1][b]) % p;
        int running = 0;
        for (int b = 0; b < p; b++) {
            running = (running + ch[a][b]) % p;
            up_[a][b] = running;
        }
    }
    for (int t = 0; t < q; t++) {
        long long n = queries[3 * t], low = queries[3 * t + 1], high = queries[3 * t + 2];
        answers[t] = (prefix(p, n, high) - prefix(p, n, low - 1) + p) % p;
    }
}

static long long input[30000];
static int output[10000];

int main(void) {
    int p, q;
    if (scanf("%d %d", &p, &q) != 2) return 0;
    for (int i = 0; i < 3 * q; i++) scanf("%lld", &input[i]);
    range_choices(p, q, input, output);
    for (int t = 0; t < q; t++) printf("%d\n", output[t]);
    return 0;
}
