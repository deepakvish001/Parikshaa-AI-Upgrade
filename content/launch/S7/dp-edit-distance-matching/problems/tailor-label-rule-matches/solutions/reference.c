#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int fits(const char* p, const char* s) {
    static char row[20005];
    int n = strlen(s);
    memset(row, 0, n + 1);
    row[0] = 1;
    for (; *p; p++) {
        if (*p == '*') {
            for (int j = 1; j <= n; j++) row[j] |= row[j - 1];
        } else {
            for (int j = n; j > 0; j--) row[j] = row[j - 1] && (*p == '?' || *p == s[j - 1]);
            row[0] = 0;
        }
    }
    return row[n];
}
static char rule[105], label[20005];

int main(void) {
    int k;
    if (scanf("%104s %d", rule, &k) != 2) return 0;
    int total = 0;
    while (k-- > 0) {
        if (scanf("%20004s", label) != 1) break;
        total += fits(rule, label);
    }
    printf("%d\n", total);
    return 0;
}
