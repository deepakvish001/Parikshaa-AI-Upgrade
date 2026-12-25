#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 1000000007LL
typedef struct { unsigned long long a[8][8]; } Mat;

static Mat times(const Mat* x, const Mat* y, int k) {
    Mat z = {{{0}}};
    for (int i = 0; i < k; i++)
        for (int j = 0; j < k; j++) {
            unsigned long long v = 0;
            for (int m = 0; m < k; m++) v += x->a[i][m] * y->a[m][j];
            z.a[i][j] = v % MOD;
        }
    return z;
}

static Mat jumps[60], sums[60];

static long long shorter(int k, int s, int t, long long length) {
    unsigned long long row[8] = {0}, next[8];
    row[s] = 1;
    long long found = 0;
    for (int j = 0; length > 0; j++, length >>= 1) {
        if (!(length & 1)) continue;
        unsigned long long add = 0;
        for (int m = 0; m < k; m++) add += row[m] * sums[j].a[m][t];
        found = (found + (long long)(add % MOD)) % MOD;
        for (int c = 0; c < k; c++) {
            unsigned long long v = 0;
            for (int m = 0; m < k; m++) v += row[m] * jumps[j].a[m][c];
            next[c] = v % MOD;
        }
        memcpy(row, next, sizeof(next));
    }
    return found;
}

/* ways is k*k row by row; queries is q*4: s t lo hi. Writes q answers. */
void window_walks(int k, const long long* ways, int q, const long long* queries, long long* answers) {
    Mat step = {{{0}}}, total = {{{0}}};
    for (int i = 0; i < k; i++) {
        total.a[i][i] = 1;
        for (int j = 0; j < k; j++) step.a[i][j] = ways[i * k + j] % MOD;
    }
    for (int level = 0; level < 60; level++) {
        jumps[level] = step;
        sums[level] = total;
        Mat more = times(&total, &step, k);
        for (int i = 0; i < k; i++)
            for (int j = 0; j < k; j++) total.a[i][j] = (total.a[i][j] + more.a[i][j]) % MOD;
        step = times(&step, &step, k);
    }
    for (int i = 0; i < q; i++) {
        int s = (int)queries[4 * i] - 1, t = (int)queries[4 * i + 1] - 1;
        long long upper = shorter(k, s, t, queries[4 * i + 3] + 1);
        long long lower = shorter(k, s, t, queries[4 * i + 2]);
        answers[i] = (upper - lower + MOD) % MOD;
    }
}

int main(void) {
    int k, q;
    if (scanf("%d %d", &k, &q) != 2) return 0;
    long long ways[64];
    for (int i = 0; i < k * k; i++) scanf("%lld", &ways[i]);
    long long* queries = (long long*)malloc(4 * q * sizeof(long long));
    long long* answers = (long long*)malloc(q * sizeof(long long));
    for (int i = 0; i < 4 * q; i++) scanf("%lld", &queries[i]);
    window_walks(k, ways, q, queries, answers);
    for (int i = 0; i < q; i++) printf("%lld\n", answers[i]);
    free(queries);
    free(answers);
    return 0;
}
