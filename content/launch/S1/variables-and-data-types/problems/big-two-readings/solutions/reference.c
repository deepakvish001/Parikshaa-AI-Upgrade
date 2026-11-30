#include <stdio.h>

int main(void) {
    long long start, end;
    if (scanf("%lld %lld", &start, &end) != 2) return 0;
    printf("Start: %lld\n", start);
    printf("End: %lld\n", end);
    return 0;
}
