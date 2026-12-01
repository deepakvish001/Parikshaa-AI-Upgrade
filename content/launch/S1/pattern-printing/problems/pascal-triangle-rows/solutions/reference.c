#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int r = 0; r < n; r++) {
        long long v = 1;
        printf("%lld", v);
        for (int k = 0; k < r; k++) {
            v = v * (r - k) / (k + 1);
            printf(" %lld", v);
        }
        printf("\n");
    }
    return 0;
}
