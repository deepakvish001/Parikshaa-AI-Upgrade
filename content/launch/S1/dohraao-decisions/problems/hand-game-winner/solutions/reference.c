#include <stdio.h>

int main(void) {
    char a, b;
    if (scanf(" %c %c", &a, &b) != 2) return 0;
    const char *ans;
    if (a == b) {
        ans = "DRAW";
    } else if ((a == 'R' && b == 'S') || (a == 'P' && b == 'R') || (a == 'S' && b == 'P')) {
        ans = "FIRST";
    } else {
        ans = "SECOND";
    }
    printf("%s\n", ans);
    return 0;
}
