#include <stdio.h>

int main(void) {
    long long population;
    if (scanf("%lld", &population) != 1) return 0;
    printf("Population: %lld\n", population);
    return 0;
}
