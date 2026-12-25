#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int rebate_days(int k, const char* reg) {
    int total = 0, skipped = 0;
    for (int i = 0;; i++) {
        char day = reg[i] ? reg[i] : 'E';
        if (day == 'S') {
            skipped++;
        } else if (day == 'E') {
            if (skipped >= k) total += skipped;
            skipped = 0;
        }
        if (!reg[i]) break;
    }
    return total;
}

int main(void) {
    static char reg[100005];
    int n, k;
    if (scanf("%d %d %100000s", &n, &k, reg) != 3) return 0;
    printf("%d\n", rebate_days(k, reg));
    return 0;
}
