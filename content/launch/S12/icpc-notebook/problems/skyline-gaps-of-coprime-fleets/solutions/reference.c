#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { long long h; int t; } Boat;
static int by_mast(const void* a, const void* b) {
    long long x = ((const Boat*)a)->h, y = ((const Boat*)b)->h;
    return (x > y) - (x < y);
}

/* t[i], h[i] describe boat i. Return the sum modulo 998244353. */
long long mast_gap_sum(int n, const int* t, const long long* h) {
    const long long mod = 998244353;
    int top = 0;
    for (int i = 0; i < n; i++) if (t[i] > top) top = t[i];
    int* mu = (int*)calloc(top + 1, sizeof(int));
    mu[1] = 1;
    for (int d = 1; d <= top; d++)
        if (mu[d])
            for (int m = 2 * d; m <= top; m += d) mu[m] -= mu[d];
    Boat* boats = (Boat*)malloc(n * sizeof(Boat));
    long long* power = (long long*)malloc((n + 1) * sizeof(long long));
    power[0] = 1;
    for (int i = 0; i < n; i++) {
        boats[i].h = h[i];
        boats[i].t = t[i];
        power[i + 1] = power[i] * 2 % mod;
    }
    qsort(boats, n, sizeof(Boat), by_mast);
    int* start = (int*)calloc(top + 2, sizeof(int));
    for (int i = 0; i < n; i++)
        for (int d = 1; d * d <= t[i]; d++) {
            if (t[i] % d) continue;
            start[d]++;
            if (d * d != t[i]) start[t[i] / d]++;
        }
    for (int d = 1; d <= top; d++) start[d] += start[d - 1];
    start[top + 1] = start[top];
    long long* list = (long long*)malloc((start[top] + 1) * sizeof(long long));
    for (int i = n - 1; i >= 0; i--)
        for (int d = 1; d * d <= boats[i].t; d++) {
            if (boats[i].t % d) continue;
            list[--start[d]] = boats[i].h;
            if (d * d != boats[i].t) list[--start[boats[i].t / d]] = boats[i].h;
        }
    long long total = 0;
    for (int d = 1; d <= top; d++) {
        int m = start[d + 1] - start[d];
        if (m == 0 || mu[d] == 0) continue;
        long long part = 0;
        for (int i = 0; i < m; i++)
            part = (part + list[start[d] + i] % mod * (power[i] - power[m - 1 - i])) % mod;
        total = (total + mu[d] * part) % mod;
    }
    free(mu); free(boats); free(power); free(start); free(list);
    return (total + mod) % mod;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* t = (int*)malloc(n * sizeof(int));
    long long* h = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%d %lld", &t[i], &h[i]);
    printf("%lld\n", mast_gap_sum(n, t, h));
    return 0;
}
