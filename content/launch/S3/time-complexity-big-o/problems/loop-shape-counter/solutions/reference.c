#include <stdio.h>

/* n * n reaches 10^18: read n as long long so every product is 64-bit. */
long long count_runs(char c, long long n) {
    long long runs = 0;
    if (c == 'A') {
        runs = n;
    } else if (c == 'B') {
        runs = n * n;
    } else if (c == 'C') {
        for (long long i = 1; i <= n; i *= 2) runs++;
    } else {
        runs = n * (n + 1) / 2;
    }
    return runs;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    for (int q = 0; q < t; q++) {
        char c;
        long long n;
        scanf(" %c %lld", &c, &n);
        printf("%lld\n", count_runs(c, n));
    }
    return 0;
}
