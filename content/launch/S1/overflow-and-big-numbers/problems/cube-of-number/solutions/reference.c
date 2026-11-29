#include <stdio.h>

int main(void) {
    long long n;
    if (scanf("%lld", &n) != 1) return 0;
    long long cube = n * n * n;
    printf("%lld\n", cube);
    return 0;
}
