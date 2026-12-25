#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main(void) {
    long long m, s, p, c;
    if (scanf("%lld %lld %lld %lld", &m, &s, &p, &c) != 4) return 0;
    printf("%lld\n", (s * p - c) * m);
    return 0;
}
