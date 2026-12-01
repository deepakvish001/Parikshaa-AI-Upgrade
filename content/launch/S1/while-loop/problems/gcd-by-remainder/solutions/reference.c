#include <stdio.h>

int main(void) {
    long long a, b;
    if (scanf("%lld %lld", &a, &b) != 2) return 0;
    while (b != 0) {
        long long r = a % b;
        a = b;
        b = r;
    }
    printf("%lld\n", a);
    return 0;
}
