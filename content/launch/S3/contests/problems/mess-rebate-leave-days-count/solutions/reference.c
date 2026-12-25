#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* days holds 'P', 'A' and 'H'; k is the shortest paid leave. */
int rebate_days(const char* days, int k) {
    int total = 0, run = 0;
    for (int i = 0;; i++) {
        char ch = days[i];
        if (ch == 'A') {
            run++;
        } else if (ch == 'P' || ch == '\0') {
            if (run >= k) total += run;
            run = 0;
        }
        if (ch == '\0') break;
    }
    return total;
}

int main(void) {
    static char days[100005];
    int k;
    if (scanf("%d %100000s", &k, days) != 2) return 0;
    printf("%d\n", rebate_days(days, k));
    return 0;
}
