#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long middle_of(long long rods, long long K, long long T) {
    return rods * (T / K) + rods * (T % K) / K;
}

/* len[i] and price[i] for i = 0..n-1. Returns the smallest total price or -1. */
long long cheapest_string(int n, long long K, long long T, const int* len, const int* price) {
    const long long INF = 1LL << 60;
    int low = len[0], high = len[0];
    for (int i = 0; i < n; i++) {
        if (len[i] < low) low = len[i];
        if (len[i] > high) high = len[i];
    }
    int D = high - low, R = D + 1, size = 2 * R + 1;
    T -= K * low; /* from now on a rod counts only its metres above the shortest one */
    if (T < 0 || T > K * D) return -1;
    long long one[500], best[1003], grown[1003];
    for (int x = 0; x <= D; x++) one[x] = INF;
    for (int i = 0; i < n; i++)
        if (price[i] < one[len[i] - low]) one[len[i] - low] = price[i];
    /* best[j] is the price of `rods` rods with the total middle - R + j */
    for (int j = 0; j < size; j++) best[j] = INF;
    best[R] = 0;
    long long rods = 0;
    int top = 0;
    while (K >> (top + 1)) top++;
    for (int bit = top; bit >= 0; bit--) {
        /* two halves with the places i and t - i */
        int shift = (int)(middle_of(2 * rods, K, T) - 2 * middle_of(rods, K, T)) + R;
        for (int j = 0; j < size; j++) {
            int t = shift + j;
            long long least = INF;
            for (int i = t > 2 * R ? t - 2 * R : 0; i <= t / 2; i++) {
                long long v = best[i] + best[t - i];
                if (v < least) least = v;
            }
            grown[j] = least;
        }
        rods *= 2;
        memcpy(best, grown, size * sizeof(long long));
        if (K >> bit & 1) {
            /* the rod is x metres long: it comes from the place u - x */
            shift = (int)(middle_of(rods + 1, K, T) - middle_of(rods, K, T));
            for (int j = 0; j < size; j++) {
                int u = shift + j;
                long long least = INF;
                for (int x = u > 2 * R ? u - 2 * R : 0; x <= D && x <= u; x++) {
                    long long v = best[u - x] + one[x];
                    if (v < least) least = v;
                }
                grown[j] = least;
            }
            rods++;
            memcpy(best, grown, size * sizeof(long long));
        }
    }
    return best[R] < INF ? best[R] : -1;
}

int main(void) {
    int n;
    long long K, T;
    if (scanf("%d %lld %lld", &n, &K, &T) != 3) return 0;
    int* len = (int*)malloc(n * sizeof(int));
    int* price = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d", &len[i], &price[i]);
    printf("%lld\n", cheapest_string(n, K, T, len, price));
    free(len), free(price);
    return 0;
}
