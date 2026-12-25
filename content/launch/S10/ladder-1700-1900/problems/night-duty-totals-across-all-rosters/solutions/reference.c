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
    static Grid P[60], Q[60];
    int S = 2 * A + 1;
    for (int i = 0; i < S; i++) P[0].v[i][0] = 1;
    P[0].v[0][1] = P[0].v[0][A + 1] = 1;
    for (int k = 1; k < A; k++) P[0].v[k][k + 1] = P[0].v[k][A + k + 1] = P[0].v[A + k][A + k + 1] = 1;
    for (int i = 0; i < S; i++)
        for (int j = A + 1; j < S; j++) Q[0].v[i][j] = P[0].v[i][j];
    for (int bit = 1; bit < 60; bit++) {
        P[bit] = multiply(&P[bit - 1], &P[bit - 1], S);
        Grid left = multiply(&P[bit - 1], &Q[bit - 1], S), right = multiply(&Q[bit - 1], &P[bit - 1], S);
        for (int i = 0; i < S; i++)
            for (int j = 0; j < S; j++) Q[bit].v[i][j] = (left.v[i][j] + right.v[i][j]) % M;
    }
    qsort(fixed, m, 2 * sizeof(long long), by_day);
    long long count[13] = {1}, total[13] = {0}, x[13], y[13], at = 0;
    for (int f = 0; f <= m; f++) {
        long long days = f < m ? fixed[2 * f] - 1 - at : D - at;
        for (int bit = 0; bit < 60; bit++)
            if (days >> bit & 1) {
                push(total, &P[bit], S, x);
                push(count, &Q[bit], S, y);
                for (int j = 0; j < S; j++) total[j] = (x[j] + y[j]) % M;
                push(count, &P[bit], S, x);
                for (int j = 0; j < S; j++) count[j] = x[j];
            }
        if (f == m) break;
        push(count, &P[0], S, x);
        push(total, &P[0], S, y);
        for (int j = 0; j < S; j++) {
            int kind = j == 0 ? 0 : (j <= A ? 1 : 2);
            count[j] = kind == fixed[2 * f + 1] ? x[j] : 0;
            total[j] = kind == fixed[2 * f + 1] ? y[j] : 0;
            if (kind == 2) total[j] = (total[j] + count[j]) % M;
        }
        at = fixed[2 * f];
    }
    *rosters = 0;
    *nights = 0;
    for (int j = 0; j < S; j++) {
        *rosters = (*rosters + count[j]) % M;
        *nights = (*nights + total[j]) % M;
    }
}

int main(void) {
    long long D;
    int A, m;
    if (scanf("%lld %d %d", &D, &A, &m) != 3) return 0;
    long long fixed[400];
    for (int i = 0; i < 2 * m; i++) scanf("%lld", &fixed[i]);
    long long rosters, nights;
    night_totals(D, A, m, fixed, &rosters, &nights);
    printf("%lld %lld\n", rosters, nights);
    return 0;
}
