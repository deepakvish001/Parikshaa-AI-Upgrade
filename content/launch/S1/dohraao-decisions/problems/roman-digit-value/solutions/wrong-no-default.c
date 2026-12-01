#include <stdio.h>

int main(void) {
    char c;
    if (scanf(" %c", &c) != 1) return 0;
    const char *ans = "";
    switch (c) {                             /* no default: any other character prints an empty line */
        case 'I': ans = "1"; break;
        case 'V': ans = "5"; break;
        case 'X': ans = "10"; break;
        case 'L': ans = "50"; break;
        case 'C': ans = "100"; break;
        case 'D': ans = "500"; break;
        case 'M': ans = "1000"; break;
    }
    printf("%s\n", ans);
    return 0;
}
