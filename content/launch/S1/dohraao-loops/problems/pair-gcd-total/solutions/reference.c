#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long total = 0;
    for (int i = 1; i <= n; i++) {
        for (int j = i + 1; j <= n; j++) {
            int a = i;
            int b = j;
            while (b != 0) {
                int r = a % b;
                a = b;
                b = r;
            }
            total += a;
        }
    }
    printf("%lld\n", total);
    return 0;
}
