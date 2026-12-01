#include <stdio.h>

int main(void) {
    long long n;
    if (scanf("%lld", &n) != 1) return 0;
    long long answer = n;
    for (long long d = 2; d * d <= n; d++) {
        if (n % d == 0) {
            answer = d;
            break;
        }
    }
    printf("%lld\n", answer);
    return 0;
}
