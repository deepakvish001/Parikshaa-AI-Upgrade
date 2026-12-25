#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Return 1 if the slip can be read as balanced brackets, else 0. */
int can_balance(const char* s) {
    int lo = 0, hi = 0;
    for (int i = 0; s[i]; i++) {
        lo += s[i] == '(' ? 1 : -1;
        hi += s[i] == ')' ? -1 : 1;
        if (hi < 0) return 0;
        if (lo < 0) lo = 0;
    }
    return lo == 0;
}

static char slip[100005];

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        if (scanf("%100000s", slip) != 1) break;
        puts(can_balance(slip) ? "YES" : "NO");
    }
    return 0;
}
