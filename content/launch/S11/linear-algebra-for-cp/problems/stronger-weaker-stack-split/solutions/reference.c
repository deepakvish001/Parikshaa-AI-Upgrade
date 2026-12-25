#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long best_weaker_bundle(int n, const long long* codes) {
    long long total = 0;
    for (int i = 0; i < n; i++) total ^= codes[i];
    long long top = 0;
    if (total) top = 1LL << (63 - __builtin_clzll(total));
    long long pivot = 0;
    long long basis[60] = {0};
    for (int i = 0; i < n; i++) {
        long long v = codes[i];
        if (v & top) {
            if (!pivot) pivot = v;
            v ^= pivot;
        }
        while (v) {
            int b = 63 - __builtin_clzll(v);
            if (!basis[b]) {
                basis[b] = v;
                break;
            }
            v ^= basis[b];
        }
    }
    long long best = 0;
    for (int b = 59; b >= 0; b--)
        if ((best ^ basis[b]) > best) best ^= basis[b];
    return best;
}

int main(void) {
    static long long codes[40000];
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%lld", &codes[i]);
    printf("%lld\n", best_weaker_bundle(n, codes));
    return 0;
}
