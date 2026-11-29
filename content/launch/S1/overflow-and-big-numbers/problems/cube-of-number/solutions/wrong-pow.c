#include <stdio.h>
#include <math.h>

int main(void) {
    long long n;
    if (scanf("%lld", &n) != 1) return 0;
    long long cube = (long long) pow(n, 3);   /* pow works in double: only about 15 to 16 correct digits */
    printf("%lld\n", cube);
    return 0;
}
