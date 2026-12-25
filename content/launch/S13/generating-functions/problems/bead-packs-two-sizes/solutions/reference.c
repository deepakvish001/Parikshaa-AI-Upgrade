#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 998244353LL

/* parts[m] = number of partitions of m, from parts[m-1] + parts[m-2] - parts[m-5] - parts[m-7] + ... */
static long long* partitions(int top) {
    long long* parts = (long long*)malloc((top + 1) * sizeof(long long));
    parts[0] = 1;
    for (int m = 1; m <= top; m++) {
        long long sum = 0;
        for (int k = 1; k * (3 * k - 1) / 2 <= m; k++) {
            int w = k * (3 * k - 1) / 2;
            long long two = parts[m - w] + (w + k <= m ? parts[m - w - k] : 0);
            sum += k % 2 == 1 ? two : -two;
        }
        parts[m] = (sum % MOD + MOD) % MOD;
    }
    return parts;
}

/* Sum of parts[i] * parts[j] over a * i + b * j = rest. */
static long long pairs(const long long* parts, long long rest, long long a, long long b, long long step) {
    long long i = 0, sum = 0;
    while (a * i <= rest && (rest - a * i) % b != 0) i++;
    for (; a * i <= rest; i += step) sum = (sum + parts[i] * parts[(rest - a * i) / b]) % MOD;
    return sum;
}

static int common(int x, int y) { return y == 0 ? x : common(y, x % y); }

/* Writes the answer to question i (n[i], a[i], b[i]) to answers[i]. */
void count_collections(int t, const int* n, const int* a, const int* b, long long* answers) {
    int top = 0;
    for (int i = 0; i < t; i++) {
        int most = n[i] / (a[i] < b[i] ? a[i] : b[i]);
        if (most > top) top = most;
    }
    long long* parts = partitions(top);
    for (int i = 0; i < t; i++) {
        int g = common(a[i], b[i]);
        long long both = (long long)(a[i] / g) * b[i], total = 0;
        for (long long k = 0; n[i] % g == 0 && k * (3 * k - 1) / 2 * both <= n[i]; k++) {
            long long w = k * (3 * k - 1) / 2;
            long long two = pairs(parts, n[i] - w * both, a[i], b[i], b[i] / g);
            if (k > 0 && (w + k) * both <= n[i]) two += pairs(parts, n[i] - (w + k) * both, a[i], b[i], b[i] / g);
            total += k % 2 == 0 ? two : -two;
        }
        answers[i] = (total % MOD + MOD) % MOD;
    }
    free(parts);
}

int main(void) {
    int t, n[3], a[3], b[3];
    long long answers[3];
    if (scanf("%d", &t) != 1) return 0;
    for (int i = 0; i < t; i++) scanf("%d %d %d", &n[i], &a[i], &b[i]);
    count_collections(t, n, a, b, answers);
    for (int i = 0; i < t; i++) printf("%lld\n", answers[i]);
    return 0;
}
