#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define M 998244353LL

static void transform(long long* v, int size) {
    for (int h = 1; h < size; h *= 2)
        for (int s = 0; s < size; s += 2 * h)
            for (int i = s; i < s + h; i++) {
                long long p = v[i], r = v[i + h];
                v[i] = (p + r) % M;
                v[i + h] = (p - r + M) % M;
            }
}

/* sequences of k pulls for one transform index */
static long long walks(long long c, long long n, int k) {
    long long cm = (c % M + M) % M;
    if (k == 1) return cm;
    long long d = n - 1, u = 0, w = 1;
    for (int bit = 30; bit >= 0; bit--) {
        long long u2 = u * ((2 * w - cm * u % M + M) % M) % M;
        long long w2 = (w * w % M - d * (u * u % M) % M + M) % M;
        u = u2;
        w = w2;
        if ((k - 2) >> bit & 1) {
            long long next = (cm * w - d * u % M + M) % M;
            u = w;
            w = next;
        }
    }
    long long second = ((cm * cm - n) % M + M) % M;
    return (second * w % M - d * cm % M * u % M + M) % M;
}

/* writes the q counts into out */
void lever_ways(int m, int k, const int* a, int n, const int* t, int q, long long* out) {
    /* TODO: your code here */
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
