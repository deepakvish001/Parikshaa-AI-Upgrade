#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Repair the string s in place. */
void fix_notice(char* s) {
    static char letters[100005], digits[100005];
    int nl = 0, nd = 0;
    for (int i = 0; s[i]; i++) {
        char c = s[i];
        if (c >= 'a' && c <= 'z') letters[nl++] = c;
        else if (c >= 'A' && c <= 'Z') letters[nl++] = (char)(c + 32);
        else if (c >= '0' && c <= '9') digits[nd++] = c;
    }
    for (int i = 0; s[i]; i++) {
        char c = s[i];
        if (c >= 'a' && c <= 'z') s[i] = letters[--nl];
        else if (c >= 'A' && c <= 'Z') s[i] = (char)(letters[--nl] - 32);
        else if (c >= '0' && c <= '9') s[i] = digits[--nd];
    }
}

static char text[100005];

int main(void) {
    if (scanf("%100000s", text) != 1) return 0;
    fix_notice(text);
    puts(text);
    return 0;
}
