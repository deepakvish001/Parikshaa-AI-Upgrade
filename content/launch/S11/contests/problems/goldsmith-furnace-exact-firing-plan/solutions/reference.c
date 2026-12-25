#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define UNIT 65536LL

static long long prefix[50005], best[50005], key[50005];
static int window_at[50005];

long long run(int n, long long price, int lo, int hi, int c) {
    long long bonus = 1 - price * UNIT;
    int head = 0, tail = 0;
    for (int i = 1; i <= n; i++) {
        long long top = best[i - 1];
        int s = i - lo;
        if (s >= 0) {
            key[s] = best[s > c ? s - c : 0] - prefix[s];
            while (tail > head && key[window_at[tail - 1]] <= key[s]) tail--;
            window_at[tail++] = s;
        }
        if (tail > head && window_at[head] < i - hi) head++;
        if (tail > head && key[window_at[head]] + prefix[i] + bonus > top) top = key[window_at[head]] + prefix[i] + bonus;
        best[i] = top;
    }
    return best[n];
}

/* Returns the largest total of exactly k firings. It is called only when they fit. */
long long best_firings(int n, const int* v, int k, int lo, int hi, int c) {
    long long limit = 1;
    for (int i = 0; i < n; i++) {
        prefix[i + 1] = prefix[i] + v[i] * UNIT;
        limit += v[i] < 0 ? -v[i] : v[i];
    }
    long long low = -limit, high = limit;
    while (low < high) {
        long long mid = low + (high - low + 1) / 2;
        long long used = run(n, mid, lo, hi, c) & (UNIT - 1);
        if (used >= k) low = mid;
        else high = mid - 1;
    }
    long long last = run(n, low, lo, hi, c);
    return (last - (last & (UNIT - 1))) / UNIT + low * k;
}

int main(void) {
    int n, k, lo, hi, c;
    static int v[50005];
    if (scanf("%d %d %d %d %d", &n, &k, &lo, &hi, &c) != 5) return 0;
    for (int i = 0; i < n; i++) if (scanf("%d", &v[i]) != 1) return 0;
    if ((long long)k * lo + (long long)(k - 1) * c > n) printf("impossible\n");
    else printf("%lld\n", best_firings(n, v, k, lo, hi, c));
    return 0;
}
