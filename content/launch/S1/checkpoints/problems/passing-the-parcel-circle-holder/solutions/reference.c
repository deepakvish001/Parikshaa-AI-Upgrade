#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main(void) {
    long long n, s, k;
    if (scanf("%lld %lld %lld", &n, &s, &k) != 3) return 0;
    printf("%lld\n", (s - 1 + k) % n + 1);
    return 0;
}
