#include <stdio.h>

int main(void) {
    long long r;
    if (scanf("%lld", &r) != 1) return 0;
    long long paise = r * 100;
    printf("%lld\n", paise);
    return 0;
}
