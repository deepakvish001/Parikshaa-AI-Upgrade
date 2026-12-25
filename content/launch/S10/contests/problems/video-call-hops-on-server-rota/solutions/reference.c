#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 1000000007LL
typedef struct { long long a[8][8]; } Mat;

static Mat times(const Mat* x, const Mat* y, int m) {
    Mat z;
    memset(&z, 0, sizeof z);
    for (int i = 0; i < m; i++)
        for (int k = 0; k < m; k++)
            for (int j = 0; j < m; j++) z.a[i][j] = (z.a[i][j] + x->a[i][k] * y->a[k][j]) % MOD;
    return z;
}

static void push(long long* v, const Mat* x, int m) {
    long long out[8] = {0};
    for (int i = 0; i < m; i++)
        for (int j = 0; j < m; j++) out[j] = (out[j] + v[i] * x->a[i][j]) % MOD;
    memcpy(v, out, sizeof out);
}

/* rows[d * m + i][j] is '1' when the hop i -> j is open in table d. Writes the q answers into out. */
void call_routes(int m, int size, char (*rows)[9], int q, const long long* n, const int* t, long long* out) {
    Mat* prefix = (Mat*)calloc(size + 1, sizeof(Mat));
    for (int i = 0; i < m; i++) prefix[0].a[i][i] = 1;
    for (int d = 0; d < size; d++) {
        Mat table;
        memset(&table, 0, sizeof table);
        for (int i = 0; i < m; i++)
            for (int j = 0; j < m; j++) table.a[i][j] = rows[d * m + i][j] - '0';
        prefix[d + 1] = times(&prefix[d], &table, m);
    }
    Mat power[60];
    power[0] = prefix[size];
    for (int b = 1; b < 60; b++) power[b] = times(&power[b - 1], &power[b - 1], m);
    for (int i = 0; i < q; i++) {
        long long k = n[i] / size;
        int r = n[i] % size;
        long long vec[8] = {1};
        for (int bit = 0; bit < 60; bit++)
            if (k >> bit & 1) push(vec, &power[bit], m);
        if (r) push(vec, &prefix[r], m);
        out[i] = vec[t[i] - 1];
    }
    free(prefix);
}

int main(void) {
    int m, size, q;
    if (scanf("%d %d %d", &m, &size, &q) != 3) return 0;
    char(*rows)[9] = malloc((size_t)m * size * sizeof *rows);
    for (int i = 0; i < m * size; i++) scanf("%8s", rows[i]);
    long long* n = (long long*)malloc(q * sizeof(long long));
    long long* out = (long long*)malloc(q * sizeof(long long));
    int* t = (int*)malloc(q * sizeof(int));
    for (int i = 0; i < q; i++) scanf("%lld %d", &n[i], &t[i]);
    call_routes(m, size, rows, q, n, t, out);
    for (int i = 0; i < q; i++) printf("%lld\n", out[i]);
    free(rows);
    free(n);
    free(out);
    free(t);
    return 0;
}
