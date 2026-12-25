#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the number of fixes. */
int ways_to_fix(const char* code) {
    int n = (int)strlen(code);
    int rest = 0;
    for (int i = 0; i < n; i++) {
        int sign = (n - 1 - i) % 2 == 0 ? 1 : -1;
        rest = (rest + sign * (code[i] - '0') + 11) % 11;
    }
    int count = 0;
    for (int i = 0; i < n; i++) {
        int sign = (n - 1 - i) % 2 == 0 ? 1 : -1;
        int d = code[i] - '0';
        int e = ((d - sign * rest) % 11 + 11) % 11;
        if (e <= 9 && e != d && !(i == 0 && e == 0)) count++;
    }
    return count;
}

int main(void) {
    static char code[100005];
    if (scanf("%100000s", code) != 1) return 0;
    printf("%d\n", ways_to_fix(code));
    return 0;
}
