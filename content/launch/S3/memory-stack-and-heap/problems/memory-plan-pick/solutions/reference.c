#include <stdio.h>

/* Byte counts reach 4 * 10^10: long long. Bits need (n + 7) / 8 bytes. */
int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    for (int q = 0; q < t; q++) {
        long long n, m;
        scanf("%lld %lld", &n, &m);
        long long limit = m * (1LL << 20);
        const char *plan;
        if (4 * n <= limit) plan = "INT";
        else if (n <= limit) plan = "BYTE";
        else if ((n + 7) / 8 <= limit) plan = "BIT";
        else plan = "NONE";
        printf("%s\n", plan);
    }
    return 0;
}
