#include <stdio.h>

int main(void) {
    long long length, width;
    if (scanf("%lld %lld", &length, &width) != 2) return 0;
    long long area = length * width;
    printf("%lld\n", area);
    return 0;
}
