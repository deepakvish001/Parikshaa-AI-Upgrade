#include <stdio.h>

int main(void) {
    long long p;
    if (scanf("%lld", &p) != 1) return 0;
    int rate;
    if (p >= 1000000) {          /* 10 lakh and above */
        rate = 5;
    } else if (p >= 100000) {    /* 1 lakh to below 10 lakh */
        rate = 4;
    } else {
        rate = 3;
    }
    long long interest = p * rate / 100;   /* p is long long, so the product is long long too */
    printf("%lld\n", interest);
    return 0;
}
