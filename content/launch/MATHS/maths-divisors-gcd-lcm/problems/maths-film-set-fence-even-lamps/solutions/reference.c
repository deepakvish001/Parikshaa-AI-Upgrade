#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* corner i is (x[i], y[i]), in order. Returns the number of lamps. */
long long even_lamps(int n, const long long* x, const long long* y) {
    long long total = 0;
    for (int i = 0; i < n; i++) {
        long long dx = x[(i + 1) % n] - x[i];
        long long dy = y[(i + 1) % n] - y[i];
        long long g = llabs(dx), rest = llabs(dy);
        while (rest) {
            long long r = g % rest;
            g = rest; rest = r;
        }
        int even_start = (x[i] + y[i]) % 2 == 0;
        if ((dx / g + dy / g) % 2 == 0) {
            total += even_start ? g : 0;
        } else {
            total += even_start ? (g + 1) / 2 : g / 2;
        }
    }
    return total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long* x = (long long*)malloc(n * sizeof(long long));
    long long* y = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) {
        if (scanf("%lld %lld", &x[i], &y[i]) != 2) return 0;
    }
    printf("%lld\n", even_lamps(n, x, y));
    free(x);
    free(y);
    return 0;
}
