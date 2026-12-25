#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* low[i], high[i], t[i] describe query i; answers go into answers. */
void count_shows(int m, int a, int b, int q, const long long* low, const long long* high, const int* t, long long* answers) {
    int limit = 6 * m + 6;
    int* seq = (int*)malloc(limit * sizeof(int));
    int x = a, y = b, period = 0;
    do {
        seq[period++] = x;
        int z = (x + y) % m;
        x = y;
        y = z;
    } while (x != a || y != b);
    int* start = (int*)calloc(m + 1, sizeof(int));
    for (int i = 0; i < period; i++) start[seq[i] + 1]++;
    for (int v = 0; v < m; v++) start[v + 1] += start[v];
    int* fill = (int*)malloc(m * sizeof(int));
    memcpy(fill, start, m * sizeof(int));
    int* spots = (int*)malloc(period * sizeof(int));
    for (int i = 0; i < period; i++) spots[fill[seq[i]]++] = i;
    for (int i = 0; i < q; i++) {
        long long got[2];
        for (int side = 0; side < 2; side++) {
            long long n = side ? high[i] : low[i] - 1;
            long long rest = n % period;
            int left = start[t[i]], right = start[t[i] + 1];
            while (left < right) {
                int mid = (left + right) / 2;
                if (spots[mid] < rest) left = mid + 1;
                else right = mid;
            }
            got[side] = n / period * (start[t[i] + 1] - start[t[i]]) + (left - start[t[i]]);
        }
        answers[i] = got[1] - got[0];
    }
    free(seq);
    free(start);
    free(fill);
    free(spots);
}

int main(void) {
    int m, a, b, q;
    if (scanf("%d %d %d %d", &m, &a, &b, &q) != 4) return 0;
    long long* low = (long long*)malloc(q * sizeof(long long));
    long long* high = (long long*)malloc(q * sizeof(long long));
    int* t = (int*)malloc(q * sizeof(int));
    long long* answers = (long long*)malloc(q * sizeof(long long));
    for (int i = 0; i < q; i++) scanf("%lld %lld %d", &low[i], &high[i], &t[i]);
    count_shows(m, a, b, q, low, high, t, answers);
    for (int i = 0; i < q; i++) printf("%lld\n", answers[i]);
    return 0;
}
