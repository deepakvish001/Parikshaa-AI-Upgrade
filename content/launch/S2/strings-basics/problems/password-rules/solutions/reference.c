#include <stdio.h>
#include <string.h>

/* Only these 8 symbols count as special; - _ . do not. */
int is_special(char ch) {
    const char *specials = "!@#$%^&*";
    for (int i = 0; specials[i] != '\0'; i++) {
        if (specials[i] == ch) return 1;
    }
    return 0;
}

const char *check_password(const char *p) {
    int n = (int)strlen(p);
    int has_upper = 0, has_lower = 0, has_digit = 0, has_special = 0;
    for (int i = 0; i < n; i++) {
        char ch = p[i];
        if (ch >= 'A' && ch <= 'Z') has_upper = 1;
        else if (ch >= 'a' && ch <= 'z') has_lower = 1;
        else if (ch >= '0' && ch <= '9') has_digit = 1;
        else if (is_special(ch)) has_special = 1;
    }
    if (n < 8) return "SHORT";
    if (!has_upper) return "NO_UPPER";
    if (!has_lower) return "NO_LOWER";
    if (!has_digit) return "NO_DIGIT";
    if (!has_special) return "NO_SPECIAL";
    return "STRONG";
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    static char p[64];
    while (t--) {
        scanf("%63s", p);
        puts(check_password(p));
    }
    return 0;
}
