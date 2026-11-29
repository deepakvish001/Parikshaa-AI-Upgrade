#include <stdio.h>

int main(void) {
    long long a, b, c;
    if (scanf("%lld %lld %lld", &a, &b, &c) != 3) return 0;
    if (a + b > c && a + c > b && b + c > a) {   /* all 3 checks must hold */
        printf("YES\n");
    } else {
        printf("NO\n");
    }
    return 0;
}
