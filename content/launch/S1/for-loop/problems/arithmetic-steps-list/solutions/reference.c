#include <stdio.h>

int main(void) {
    long long a, d;
    int c;
    if (scanf("%lld %lld %d", &a, &d, &c) != 3) return 0;
    long long term = a;
    for (int i = 1; i <= c; i++) {
        if (i > 1) printf(" ");
        printf("%lld", term);
        term += d;
    }
    printf("\n");
    return 0;
}
