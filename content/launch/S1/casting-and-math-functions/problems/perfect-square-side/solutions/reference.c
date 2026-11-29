#include <stdio.h>
#include <math.h>

int main(void) {
    long long a;
    if (scanf("%lld", &a) != 1) return 0;
    long long side = llround(sqrt((double) a));     /* round to the nearest whole number, do not just cut */
    printf("%lld\n", side);
    return 0;
}
