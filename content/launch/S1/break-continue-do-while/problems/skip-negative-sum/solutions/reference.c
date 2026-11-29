#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long total = 0;
    int count = 0;
    for (int i = 0; i < n; i++) {
        long long x;
        scanf("%lld", &x);
        if (x < 0) {
            continue;
        }
        total += x;
        count++;
    }
    printf("%lld %d\n", total, count);
    return 0;
}
