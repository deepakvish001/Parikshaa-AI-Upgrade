#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int top_of(int* root, int x) {
    while (root[x] != x) {
        root[x] = root[root[x]];
        x = root[x];
    }
    return x;
}

static long long inverse_of(long long value) {
    long long result = 1, mod = 1000000007;
    for (long long e = mod - 2; e > 0; e >>= 1) {
        if (e & 1) result = result * value % mod;
        value = value * value % mod;
    }
    return result;
}

/* route j joins u[j] and v[j]. Writes the score and the number of sets after every route. */
void patrol_report(int n, const int* a, int m, const int* u, const int* v, long long* score_out, long long* ways_out) {
    /* TODO: your code here */
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
