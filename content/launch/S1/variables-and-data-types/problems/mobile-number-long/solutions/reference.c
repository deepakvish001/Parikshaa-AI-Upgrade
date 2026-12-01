#include <stdio.h>

int main(void) {
    long long m;
    char name[32];
    if (scanf("%lld %31s", &m, name) != 2) return 0;
    printf("Call %s at %lld\n", name, m);
    return 0;
}
