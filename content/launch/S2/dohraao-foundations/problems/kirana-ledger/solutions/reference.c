#include <stdio.h>
#include <string.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long balance = 0; /* up to 3·10^4 · 10^9: needs 64 bits */
    long long best_spend = 0;
    char best_item[16] = "NONE";
    for (int k = 0; k < n; k++) {
        char sign[4], item[16];
        long long amount;
        scanf("%3s %lld %15s", sign, &amount, item);
        balance += (sign[0] == '+') ? amount : -amount;
        if (sign[0] == '-' && amount > best_spend) { /* strict >, so the first biggest spend stays */
            best_spend = amount;
            strcpy(best_item, item);
        }
    }
    printf("%lld\n%s\n", balance, best_item);
    return 0;
}
