#include <stdio.h>

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    for (int tc = 1; tc <= t; tc++) {
        long long l, w;
        scanf("%lld %lld", &l, &w);
        long long area = l * w;
        printf("%lld\n", area);
    }
    return 0;
}
