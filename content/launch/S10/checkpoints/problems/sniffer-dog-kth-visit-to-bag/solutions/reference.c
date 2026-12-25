#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* queries holds n s p k for each question. Write the second of the k-th sniff of each into answers. */
void sniff_times(int q, const long long* queries, long long* answers) {
    for (int i = 0; i < q; i++) {
        long long n = queries[4 * i], s = queries[4 * i + 1], p = queries[4 * i + 2], k = queries[4 * i + 3];
        if (n == 1) {
            answers[i] = k - 1;
            continue;
        }
        long long period = 2 * (n - 1);
        long long a = (p - 1 - (s - 1) + period) % period;
        long long b = (period - (p - 1) - (s - 1) + period) % period;
        long long first = a < b ? a : b, second = a < b ? b : a;
        long long size = a == b ? 1 : 2;
        long long offset = (k - 1) % size == 0 ? first : second;
        answers[i] = (k - 1) / size * period + offset;
    }
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    long long* queries = (long long*)malloc(4 * (size_t)q * sizeof(long long));
    for (int i = 0; i < 4 * q; i++) scanf("%lld", &queries[i]);
    long long* answers = (long long*)malloc(q * sizeof(long long));
    sniff_times(q, queries, answers);
    for (int i = 0; i < q; i++) printf("%lld\n", answers[i]);
    free(queries);
    free(answers);
    return 0;
}
