#include <stdio.h>

/* A loop over the digits; the string is read one character at a time. */
int main(void) {
    const long long MOD = 1000000007LL;
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int c = getchar();
    while (c < '0' || c > '9') c = getchar();
    long long balance = 0, total = 0;
    for (int i = 0; i < n; i++) {
        balance += c - '0';
        total = (total + balance) % MOD;
        c = getchar();
    }
    printf("%lld\n%lld\n", balance, total);
    return 0;
}
