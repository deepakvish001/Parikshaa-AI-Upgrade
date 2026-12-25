#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long squares(long long x) {
    return x * (x + 1) * (2 * x + 1) / 6;
}

/* Returns the number of complete layers from side a and writes the ladoos left. */
long long ladoo_layers(long long total, long long a, long long* left) {
    long long before = squares(a - 1);
    long long low = 0, high = 200000;
    while (low < high) {
        long long mid = (low + high + 1) / 2;
        if (squares(a - 1 + mid) - before <= total) low = mid;
        else high = mid - 1;
    }
    *left = total - (squares(a - 1 + low) - before);
    return low;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long total, a, left;
        if (scanf("%lld %lld", &total, &a) != 2) return 0;
        long long layers = ladoo_layers(total, a, &left);
        printf("%lld %lld\n", layers, left);
    }
    return 0;
}
