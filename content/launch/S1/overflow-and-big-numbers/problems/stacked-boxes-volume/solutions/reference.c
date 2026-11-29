#include <stdio.h>

int main(void) {
    int l, w, h;
    if (scanf("%d %d %d", &l, &w, &h) != 3) return 0;
    long long vol = 1LL * l * w * h;
    printf("%lld\n", vol);
    return 0;
}
