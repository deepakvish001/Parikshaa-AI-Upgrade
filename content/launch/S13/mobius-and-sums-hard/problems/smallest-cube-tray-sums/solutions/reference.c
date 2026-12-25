#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 1000000007LL

int* primes;
int many = 0;
long long total = 0;

/* 1 + 2 + ... + x */
long long triangle(long long x) {
    long long a = x % 2 == 0 ? x / 2 : x;
    long long b = x % 2 == 0 ? x + 1 : (x + 1) / 2;
    return a % MOD * (b % MOD) % MOD;
}

/* rest = n / k and h = h(k); primes from index first on may still be used */
void walk(long long rest, long long h, int first) {
    total = (total + h * triangle(rest)) % MOD;
    for (int i = first; i < many; i++) {
        long long p = primes[i], left = rest / (p * p);
        if (left == 0) break;
        long long side = p;
        for (int e = 2; left > 0; e++, left /= p) {
            if (e % 3 == 1) {
                side *= p;
                continue;
            }
            walk(left, h * (side % MOD) % MOD * (1 - p + MOD) % MOD, i + 1);
        }
    }
}

/* Return the sum of the smallest sides for the teams 1..n, modulo MOD. */
long long sum_of_sides(long long n) {
    long long top = (long long)sqrt((double)n);
    while (top * top > n) top--;
    while ((top + 1) * (top + 1) <= n) top++;
    char* composite = (char*)calloc(top + 1, 1);
    primes = (int*)malloc((top + 1) * sizeof(int));
    for (long long p = 2; p <= top; p++) {
        if (composite[p]) continue;
        primes[many++] = (int)p;
        for (long long j = p * p; j <= top; j += p) composite[j] = 1;
    }
    walk(n, 1, 0);
    free(composite);
    free(primes);
    return total;
}

int main(void) {
    long long n;
    if (scanf("%lld", &n) != 1) return 0;
    printf("%lld\n", sum_of_sides(n));
    return 0;
}
