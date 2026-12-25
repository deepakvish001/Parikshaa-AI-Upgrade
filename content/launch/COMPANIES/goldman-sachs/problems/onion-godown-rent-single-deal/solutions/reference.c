#include <limits.h>

/* price[0] is the price of day 1. Write profit, buy day and sell day into out[0..2]. */
void best_deal(int n, int k, long long c, const long long* price, long long* out) {
    long long low = LLONG_MAX, buy = 0;
    out[0] = out[1] = out[2] = 0;
    for (long long s = (long long)k + 1; s <= n; s++) {
        long long b = s - k;
        long long key = price[b - 1] - c * b;
        if (key <= low) { low = key; buy = b; }
        long long profit = price[s - 1] - c * s - low;
        if (profit > out[0] || (profit == out[0] && profit > 0 && s - buy < out[2] - out[1])) {
            out[0] = profit;
            out[1] = buy;
            out[2] = s;
        }
    }
}

int main(void) {
    int n, k;
    long long c;
    if (scanf("%d %d %lld", &n, &k, &c) != 3) return 0;
    long long* price = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld", &price[i]);
    long long out[3];
    best_deal(n, k, c, price, out);
    printf("%lld %lld %lld\n", out[0], out[1], out[2]);
    free(price);
    return 0;
}
