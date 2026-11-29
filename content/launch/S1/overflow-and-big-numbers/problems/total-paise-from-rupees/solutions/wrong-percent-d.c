#include <stdio.h>

int main(void) {
    long long r;
    if (scanf("%lld", &r) != 1) return 0;
    long long paise = r * 100;
    printf("%d\n", paise);   /* %d expects an int: only the low 32 bits of the long long come out */
    return 0;
}
