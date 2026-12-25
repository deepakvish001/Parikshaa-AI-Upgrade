#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define M 998244353LL

typedef struct {
    long long v[13][13];
} Grid;

static Grid multiply(const Grid* x, const Grid* y, int S) {
    Grid out = {0};
    for (int i = 0; i < S; i++)
        for (int k = 0; k < S; k++)
            for (int j = 0; j < S; j++) out.v[i][j] = (out.v[i][j] + x->v[i][k] * y->v[k][j]) % M;
    return out;
}

static void push(long long* row, const Grid* x, int S, long long* out) {
    for (int j = 0; j < S; j++) {
        long long sum = 0;
        for (int i = 0; i < S; i++) sum = (sum + row[i] * x->v[i][j]) % M;
        out[j] = sum;
    }
}

static int by_day(const void* x, const void* y) {
    long long a = *(const long long*)x, b = *(const long long*)y;
    return (a > b) - (a < b);
}

/* fixed holds day and kind of each fixed day, one after the other; it may be reordered. */
void night_totals(long long D, int A, int m, long long* fixed, long long* rosters, long long* nights) {
    /* TODO: your code here */
    *rosters = 0;
    *nights = 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
