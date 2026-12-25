#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main(void) {
    long long have, need, day = 0;
    if (scanf("%lld %lld", &have, &need) != 2) return 0;
    while (have < need) {
        day++;
        have += day;
    }
    printf("%lld\n", day);
    return 0;
}
