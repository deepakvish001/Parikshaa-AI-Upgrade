#include <stdio.h>

/* n * (n - 1) reaches 4*10^18, so everything is long long. */
long long handshakes(long long n) {
    return n * (n - 1) / 2;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    for (int i = 0; i < t; i++) {
        long long n;
        scanf("%lld", &n);
        printf("%lld\n", handshakes(n));
    }
    return 0;
}
