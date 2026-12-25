#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define M 998244353LL

static long long power(long long b, long long e) {
    long long out = 1;
    for (; e; e >>= 1, b = b * b % M)
        if (e & 1) out = out * b % M;
    return out;
}

static int by_day(const void* x, const void* y) {
    int a = *(const int*)x, b = *(const int*)y;
    return (a > b) - (a < b);
}

/* pilots holds l, r, p of each booking, one after the other. */
long long expected_stretches(int days, int n, const int* pilots) {
    long long chance[101], back[101];
    long long inv100 = power(100, M - 2);
    for (int p = 0; p <= 100; p++) chance[p] = p * inv100 % M;
    for (int p = 1; p <= 100; p++) back[p] = 100 * power(p, M - 2) % M;
    int (*events)[3] = malloc((2 * n + 1) * sizeof(*events));
    int m = 1;
    events[0][0] = 1;
    events[0][1] = 0;
    events[0][2] = 0;
    for (int i = 0; i < n; i++) {
        int l = pilots[3 * i], r = pilots[3 * i + 1], p = pilots[3 * i + 2];
        events[m][0] = l;
        events[m][1] = 1;
        events[m++][2] = p;
        if (r < days) {
            events[m][0] = r + 1;
            events[m][1] = -1;
            events[m++][2] = p;
        }
    }
    qsort(events, m, sizeof(*events), by_day);
    long long total = 0, previous = 0, product = 1;
    int zeros = 0, i = 0;
    while (i < m) {
        int day = events[i][0], sure = 0;
        long long started = 1;
        while (i < m && events[i][0] == day) {
            int kind = events[i][1], p = events[i][2];
            if (kind == 1) {
                if (p == 0) {
                    zeros++;
                    sure++;
                } else {
                    product = product * chance[p] % M;
                    started = started * chance[p] % M;
                }
            } else if (kind == -1) {
                if (p == 0) zeros--;
                else product = product * back[p] % M;
            }
            i++;
        }
        long long now = zeros ? 0 : product;
        long long both = sure ? 0 : previous * started % M;
        total = (total + now - both + M) % M;
        previous = now;
    }
    free(events);
    return total;
}

int main(void) {
    int days, n;
    if (scanf("%d %d", &days, &n) != 2) return 0;
    int* pilots = (int*)malloc(3 * n * sizeof(int));
    for (int i = 0; i < 3 * n; i++) scanf("%d", &pilots[i]);
    printf("%lld\n", expected_stretches(days, n, pilots));
    free(pilots);
    return 0;
}
