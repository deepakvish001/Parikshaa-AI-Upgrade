#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 998244353LL

static void transform(long long* a, int size) {
    for (int h = 1; h < size; h *= 2)
        for (int i = 0; i < size; i += 2 * h)
            for (int j = i; j < i + h; j++) {
                long long u = a[j], v = a[j + h];
                a[j] = (u + v) % MOD;
                a[j + h] = (u - v + MOD) % MOD;
            }
}

/* Writes the 2^m counts modulo 998244353 into res. */
void stamp_counts(int m, int k, const int* code, int n, long long* res) {
    /* TODO: your code here */
    for (int i = 0; i < (1 << m); i++) res[i] = 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
