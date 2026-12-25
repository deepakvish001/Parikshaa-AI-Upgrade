#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef unsigned long long u64;

u64 mulmod(u64 a, u64 b, u64 m) {
    return (unsigned __int128)a * b % m;
}

u64 powmod(u64 a, u64 e, u64 m) {
    u64 r = 1 % m;
    a %= m;
    while (e) {
        if (e & 1) r = mulmod(r, a, m);
        a = mulmod(a, a, m);
        e >>= 1;
    }
    return r;
}

int isPrime(u64 n) {
    static const u64 bases[12] = {2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37};
    if (n < 2) return 0;
    for (int i = 0; i < 12; i++)
        if (n % bases[i] == 0) return n == bases[i];
    u64 d = n - 1;
    int s = 0;
    while (!(d & 1)) d >>= 1, s++;
    for (int i = 0; i < 12; i++) {
        u64 x = powmod(bases[i], d, n);
        if (x == 1 || x == n - 1) continue;
        int good = 0;
        for (int j = 1; j < s && !good; j++) {
            x = mulmod(x, x, n);
            good = x == n - 1;
        }
        if (!good) return 0;
    }
    return 1;
}

u64 common(u64 a, u64 b) {
    while (b) {
        u64 t = a % b;
        a = b;
        b = t;
    }
    return a;
}

/* one proper divisor of a composite n */
u64 rho(u64 n) {
    if (!(n & 1)) return 2;
    for (u64 c = 1;; c++) {
        u64 x = 2, y = 2, ys = 2, q = 1, g = 1;
        for (u64 r = 1; g == 1; r <<= 1) {
            x = y;
            for (u64 i = 0; i < r; i++) y = (mulmod(y, y, n) + c) % n;
            for (u64 k = 0; k < r && g == 1; k += 128) {
                ys = y;
                for (u64 i = 0; i < 128 && i < r - k; i++) {
                    y = (mulmod(y, y, n) + c) % n;
                    q = mulmod(q, x > y ? x - y : y - x, n);
                }
                g = common(q, n);
            }
        }
        if (g == n) {
            do {
                ys = (mulmod(ys, ys, n) + c) % n;
                g = common(x > ys ? x - ys : ys - x, n);
            } while (g == 1);
        }
        if (g != n) return g;
    }
}

/* writes the prime factors of n, with repeats, into out; returns the new count */
int factorInto(u64 n, u64* out, int have) {
    if (n == 1) return have;
    if (isPrime(n)) {
        out[have] = n;
        return have + 1;
    }
    u64 d = rho(n);
    have = factorInto(d, out, have);
    return factorInto(n / d, out, have);
}

#define MOD 1000000007LL

int count_growths(long long order, int b, const long long* cracked) {
    u64 n = order;
    u64 found[64], primes[64];
    int exps[64], stride[64], digit[64] = {0};
    int have = factorInto(n, found, 0);
    for (int i = 1; i < have; i++)
        for (int j = i; j > 0 && found[j - 1] > found[j]; j--) {
            u64 t = found[j];
            found[j] = found[j - 1];
            found[j - 1] = t;
        }
    int w = 0;
    for (int i = 0; i < have; i++) {
        if (w == 0 || primes[w - 1] != found[i]) {
            primes[w] = found[i];
            exps[w++] = 1;
        } else exps[w - 1]++;
    }
    int total = 1;
    for (int i = 0; i < w; i++) stride[i] = total, total *= exps[i] + 1;
    char* blocked = (char*)calloc(total, 1);
    long long* ways = (long long*)calloc(total, sizeof(long long));
    for (int k = 0; k < b; k++) {
        u64 size = cracked[k];
        if (n % size) continue;
        int index = 0;
        for (int i = 0; i < w; i++)
            while (size % primes[i] == 0) size /= primes[i], index += stride[i];
        blocked[index] = 1;
    }
    ways[0] = !blocked[0];
    for (int index = 1; index < total; index++) {
        int i = 0;
        while (digit[i] == exps[i]) digit[i++] = 0;
        digit[i]++;
        if (blocked[index]) continue;
        long long sum = 0;
        for (int j = 0; j < w; j++)
            if (digit[j]) sum += ways[index - stride[j]];
        ways[index] = sum % MOD;
    }
    int answer = ways[total - 1];
    free(blocked);
    free(ways);
    return answer;
}

int main(void) {
    long long n;
    int b;
    if (scanf("%lld %d", &n, &b) != 2) return 0;
    long long* cracked = (long long*)malloc((b + 1) * sizeof(long long));
    for (int i = 0; i < b; i++) scanf("%lld", &cracked[i]);
    printf("%d\n", count_growths(n, b, cracked));
    return 0;
}
