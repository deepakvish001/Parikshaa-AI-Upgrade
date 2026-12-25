#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* x lists the n shot positions in order. Returns the total number of clicks. */
long long total_clicks(int b, int n, const long long* x) {
    long long old[64] = {0};
    long long total = 0;
    for (int k = 0; k < n; k++) {
        long long value = x[k];
        for (int i = 0; i < 64; i++) {
            long long digit = ((value % b) + b) % b;
            value = (value - digit) / (-b);
            total += llabs(digit - old[i]);
            old[i] = digit;
        }
    }
    return total;
}

int main(void) {
    int b, n;
    if (scanf("%d %d", &b, &n) != 2) return 0;
    long long* x = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld", &x[i]);
    printf("%lld\n", total_clicks(b, n, x));
    free(x);
    return 0;
}
