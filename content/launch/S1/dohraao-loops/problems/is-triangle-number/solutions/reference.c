#include <stdio.h>

int main(void) {
    long long n;
    if (scanf("%lld", &n) != 1) return 0;
    long long k = 0;
    long long total = 0;
    while (total < n) {
        k++;
        total += k;
    }
    if (total == n) {
        printf("YES %lld\n", k);
    } else {
        printf("NO\n");
    }
    return 0;
}
