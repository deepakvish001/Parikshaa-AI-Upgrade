#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* l, r count from 1. Writes the answer of question k into answers[k]. */
void fewest_own(int n, const int* v, int q, const int* l, const int* r, const long long* t, long long* answers) {
    static int* before[30];
    static long long* total[30];
    static int* table[30][17];
    for (int bits = 0; bits < 30; bits++) {
        int* count = calloc(n + 1, sizeof(int));
        for (int i = 0; i < n; i++) count[i + 1] = count[i] + ((v[i] >> bits) == 1);
        int size = count[n];
        if (size == 0) continue;
        before[bits] = count;
        total[bits] = calloc(size + 1, sizeof(long long));
        table[bits][0] = malloc(size * sizeof(int));
        for (int i = 0, k = 0; i < n; i++)
            if ((v[i] >> bits) == 1) {
                table[bits][0][k] = v[i];
                total[bits][k + 1] = total[bits][k] + v[i];
                k++;
            }
        for (int level = 1; (1 << level) <= size; level++) {
            int half = 1 << (level - 1), length = size - (1 << level) + 1;
            table[bits][level] = malloc(length * sizeof(int));
            for (int i = 0; i < length; i++) {
                int a = table[bits][level - 1][i], b = table[bits][level - 1][i + half];
                table[bits][level][i] = a < b ? a : b;
            }
        }
    }
    for (int k = 0; k < q; k++) {
        long long own = 0, have = 0;
        for (int bits = 0; bits < 30 && have < t[k]; bits++) {
            if (!before[bits]) continue;
            int lo = before[bits][l[k] - 1], hi = before[bits][r[k]];
            if (lo == hi) continue;
            int level = 0;
            while ((2 << level) <= hi - lo) level++;
            int a = table[bits][level][lo], b = table[bits][level][hi - (1 << level)];
            long long small = a < b ? a : b;
            if (have < small) {
                long long need = small < t[k] ? small : t[k];
                own += need - have;
                have = need;
            }
            if (have >= t[k]) break;
            have += total[bits][hi] - total[bits][lo];
        }
        if (have < t[k]) own += t[k] - have;
        answers[k] = own;
    }
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* v = malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &v[i]);
    int* l = malloc(q * sizeof(int));
    int* r = malloc(q * sizeof(int));
    long long* t = malloc(q * sizeof(long long));
    long long* answers = malloc(q * sizeof(long long));
    for (int k = 0; k < q; k++) scanf("%d %d %lld", &l[k], &r[k], &t[k]);
    fewest_own(n, v, q, l, r, t, answers);
    for (int k = 0; k < q; k++) printf("%lld\n", answers[k]);
    return 0;
}
