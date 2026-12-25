#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main(void) {
    long long n;
    if (scanf("%lld", &n) != 1) return 0;
    int total = 0;
    do {
        switch (n % 10) {
            case 1: total += 2; break;
            case 7: total += 3; break;
            case 4: total += 4; break;
            case 2: case 3: case 5: total += 5; break;
            case 8: total += 7; break;
            default: total += 6;
        }
        n /= 10;
    } while (n > 0);
    printf("%d\n", total);
    return 0;
}
