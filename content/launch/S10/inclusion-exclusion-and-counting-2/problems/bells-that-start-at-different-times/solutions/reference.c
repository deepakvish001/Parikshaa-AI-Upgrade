#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long ringing_seconds(long long T, int k, const long long* start, const long long* period) {
    static long long firsts[4096], steps[4096];
    static int signs[4096];
    firsts[0] = 0;
    steps[0] = 1;
    signs[0] = -1;
    int size = 1;
    long long total = 0;
    for (int i = 0; i < k; i++) {
        long long s = start[i], p = period[i];
        int before = size;
        for (int j = 0; j < before; j++) {
            long long first = firsts[j], step = steps[j];
            int sign = signs[j];
            if (s > first) first += (s - first + step - 1) / step * step;
            long long tries = 0;
            while (tries < p && first <= T && (first - s) % p != 0) {
                first += step;
                tries++;
            }
            if (tries == p || first > T) continue;
            long long a = step, b = p;
            while (b) {
                long long r = a % b;
                a = b;
                b = r;
            }
            long long both = step / a * p;
            if (both > T + 1) both = T + 1;
            total -= sign * ((T - first) / both + 1);
            firsts[size] = first;
            steps[size] = both;
            signs[size++] = -sign;
        }
    }
    return total;
}

int main(void) {
    int k;
    long long T, start[12], period[12];
    if (scanf("%d %lld", &k, &T) != 2) return 0;
    for (int i = 0; i < k; i++) scanf("%lld %lld", &start[i], &period[i]);
    printf("%lld\n", ringing_seconds(T, k, start, period));
    return 0;
}
