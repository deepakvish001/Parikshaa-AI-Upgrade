#include <stdio.h>
#include <string.h>

/* The rules are checked in the order of the statement: length, then digits, then the checksum. */
const char *check_pnr(const char *s) {
    int len = (int)strlen(s);
    if (len != 10) return "LENGTH";
    for (int i = 0; i < len; i++) {
        if (s[i] < '0' || s[i] > '9') return "NOT_DIGITS";
    }
    int total = 0;
    for (int k = 0; k < 9; k++) total += s[k] - '0';
    if (total % 10 != s[9] - '0') return "CHECKSUM";
    return "VALID";
}

int main(void) {
    int t;
    char s[32];
    if (scanf("%d", &t) != 1) return 0;
    for (int k = 0; k < t; k++) {
        if (scanf("%31s", s) != 1) break;
        puts(check_pnr(s));
    }
    return 0;
}
