#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* a[i], b[i]: the sides of plot i + 1. Fill answer with count, plot and c. */
void winning_cuts(int n, long long k, const long long* a, const long long* b, long long* answer) {
    long long* quotient = (long long*)malloc(n * sizeof(long long));
    long long* belows = (long long*)malloc(n * sizeof(long long));
    long long* values = (long long*)malloc(n * sizeof(long long));
    long long total = 0;
    long long steps[100];
    for (int i = 0; i < n; i++) {
        long long x = a[i] > b[i] ? a[i] : b[i], y = a[i] > b[i] ? b[i] : a[i];
        int len = 0;
        while (y) {
            steps[len++] = x / y;
            long long r = x % y;
            x = y;
            y = r;
        }
        long long value = 0, below = 0;
        for (int j = len - 1; j >= 0; j--) {
            below = value;
            long long m = steps[j] % (k + 1);
            if (m == 0) value = below;
            else value = m <= below ? m - 1 : m;
        }
        quotient[i] = steps[0];
        belows[i] = below;
        values[i] = value;
        total ^= value;
    }
    answer[0] = answer[1] = answer[2] = 0;
    for (int i = 0; i < n; i++) {
        long long q = quotient[i], below = belows[i], value = values[i];
        long long target = total ^ value;
        if (target == value || target > k) continue;
        long long m = target == below ? 0 : (target < below ? target + 1 : target);
        long long c = ((q % (k + 1)) - m + (k + 1)) % (k + 1);
        if (c <= q) {
            answer[0]++;
            if (!answer[1]) {
                answer[1] = i + 1;
                answer[2] = c;
            }
        }
    }
    free(quotient);
    free(belows);
    free(values);
}

int main(void) {
    int n;
    long long k;
    if (scanf("%d %lld", &n, &k) != 2) return 0;
    long long* a = (long long*)malloc(n * sizeof(long long));
    long long* b = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld %lld", &a[i], &b[i]);
    long long answer[3];
    winning_cuts(n, k, a, b, answer);
    printf("%lld %lld %lld\n", answer[0], answer[1], answer[2]);
    free(a);
    free(b);
    return 0;
}
