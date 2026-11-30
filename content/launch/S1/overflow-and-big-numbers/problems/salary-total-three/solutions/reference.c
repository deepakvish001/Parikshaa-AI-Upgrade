#include <stdio.h>

int main(void) {
    long long salem, hosur, trichy;
    if (scanf("%lld %lld %lld", &salem, &hosur, &trichy) != 3) return 0;
    long long total = salem + hosur + trichy;
    printf("%lld\n", total);
    return 0;
}
