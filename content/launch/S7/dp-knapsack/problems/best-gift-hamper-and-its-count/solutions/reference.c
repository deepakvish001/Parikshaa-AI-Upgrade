#include <stdio.h>
#include <stdlib.h>
#include <string.h>

void best_hampers(int n, int B, const int* price, const int* charm, int* top, int* number) {
    static int best[10005], ways[10005];
    const int MOD = 1000000007;
    for (int m = 0; m <= B; m++) ways[m] = 1;
    for (int i = 0; i < n; i++) {
        for (int money = B; money >= price[i]; money--) {
            int got = best[money - price[i]] + charm[i];
            if (got > best[money]) {
                best[money] = got;
                ways[money] = ways[money - price[i]];
            } else if (got == best[money]) {
                ways[money] = (ways[money] + ways[money - price[i]]) % MOD;
            }
        }
    }
    *top = best[B];
    *number = ways[B];
}

int main(void) {
    int n, B, price[100], charm[100], top, number;
    if (scanf("%d %d", &n, &B) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d %d", &price[i], &charm[i]);
    best_hampers(n, B, price, charm, &top, &number);
    printf("%d %d\n", top, number);
    return 0;
}
