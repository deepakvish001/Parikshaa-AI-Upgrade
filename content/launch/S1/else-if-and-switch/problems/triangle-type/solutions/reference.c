#include <stdio.h>

int main(void) {
    long long a, b, c;
    if (scanf("%lld %lld %lld", &a, &b, &c) != 3) return 0;
    int valid = a + b > c && a + c > b && b + c > a;
    if (!valid) {
        printf("INVALID\n");
    } else if (a == b && b == c) {
        printf("EQUILATERAL\n");
    } else if (a == b || b == c || a == c) {
        printf("ISOSCELES\n");
    } else {
        printf("SCALENE\n");
    }
    return 0;
}
