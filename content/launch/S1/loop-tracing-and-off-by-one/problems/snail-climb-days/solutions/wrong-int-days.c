#include <stdio.h>

int main(void) {
    long long h, u, d;
    if (scanf("%lld %lld %lld", &h, &u, &d) != 3) return 0;
    /* h, u and d are long long, but the answer is kept in an int:
       for big h the number of days passes 2^31 - 1 and is cut */
    int days;
    if (u >= h) {
        days = 1;
    } else {
        long long step = u - d;
        days = 1 + (h - u + step - 1) / step;
    }
    printf("%d\n", days);
    return 0;
}
