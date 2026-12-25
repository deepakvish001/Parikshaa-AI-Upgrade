#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define BASE 1000000000ULL
/* Writes the token number as decimal text into out (room for 10000 characters). */
void original_token(long long n, int r, const int* k, char* out) {
    static unsigned long long x[1200], q[1200];
    int size = 0;
    for (unsigned long long v = n; v; v /= BASE) x[size++] = v % BASE;
    for (int i = r - 1; i >= 0; i--) {
        unsigned long long d = k[i] - 1;
        memcpy(q, x, size * sizeof(x[0]));
        for (int j = 0;; j++) {
            if (q[j]) {
                q[j]--;
                break;
            }
            q[j] = BASE - 1;
        }
        unsigned long long rest = 0;
        for (int j = size - 1; j >= 0; j--) {
            unsigned long long cur = rest * BASE + q[j];
            q[j] = cur / d;
            rest = cur % d;
        }
        unsigned long long carry = 0;
        for (int j = 0; j < size; j++) {
            unsigned long long sum = x[j] + q[j] + carry;
            carry = sum >= BASE;
            x[j] = carry ? sum - BASE : sum;
        }
        if (carry) x[size++] = 1;
    }
    int at = sprintf(out, "%llu", x[size - 1]);
    for (int j = size - 2; j >= 0; j--) at += sprintf(out + at, "%09llu", x[j]);
}

int main(void) {
    long long n;
    int r;
    if (scanf("%lld %d", &n, &r) != 2) return 0;
    int* k = (int*)malloc(r * sizeof(int));
    for (int i = 0; i < r; i++) scanf("%d", &k[i]);
    static char out[10000];
    original_token(n, r, k, out);
    printf("%s\n", out);
    free(k);
    return 0;
}
