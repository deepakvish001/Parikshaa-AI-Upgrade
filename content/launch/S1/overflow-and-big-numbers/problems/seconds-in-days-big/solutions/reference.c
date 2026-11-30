#include <stdio.h>

int main(void) {
    long long days;
    if (scanf("%lld", &days) != 1) return 0;
    long long perDay = 86400;
    long long seconds = days * perDay;
    printf("%lld\n", seconds);
    return 0;
}
