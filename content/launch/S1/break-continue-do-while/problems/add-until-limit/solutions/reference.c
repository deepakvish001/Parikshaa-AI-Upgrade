#include <stdio.h>

int main(void) {
    long long L;
    int n;
    if (scanf("%lld %d", &L, &n) != 2) return 0;
    int count = 0;
    long long total = 0;
    for (int i = 0; i < n; i++) {
        int x;
        scanf("%d", &x);
        if (total + x > L) {
            break;
        }
        total += x;
        count++;
    }
    printf("%d %lld\n", count, total);
    return 0;
}
