#include <stdio.h>

int main(void) {
    int l, w, h;
    if (scanf("%d %d %d", &l, &w, &h) != 3) return 0;
    long long vol = l * w * h;   /* the whole product is done in int, then put in the big box */
    printf("%lld\n", vol);
    return 0;
}
