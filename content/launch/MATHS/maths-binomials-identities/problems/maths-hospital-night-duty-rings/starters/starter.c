#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define M 1000000007LL

static long long power(long long b, long long e) {
    long long r = 1;
    for (; e > 0; e >>= 1, b = b * b % M)
        if (e & 1) r = r * b % M;
    return r;
}

/* out[i] receives the answer for queries[i] */
void count_rings(int k, const int* queries, int q, long long* out) {
    /* TODO: your code here */
    for (int i = 0; i < q; i++) out[i] = 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
