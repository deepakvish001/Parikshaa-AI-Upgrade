#include <stdio.h>

int main(void) {
    long long length, width;
    if (scanf("%lld %lld", &length, &width) != 2) return 0;
    long long area = length * width;
    printf("%d\n", area);   /* %d is the int format: a long long printed with it comes out wrong */
    return 0;
}
