#include <stdio.h>
#include <string.h>

int is_digit_char(char c) { return c >= '0' && c <= '9'; }

int is_upper_char(char c) { return c >= 'A' && c <= 'Z'; }

/* Rule 1 first: exactly 7 characters. Only then is it safe to read s[0] to s[6]. */
int is_valid_roll(const char *s) {
    int n = (int)strlen(s);
    if (n != 7) return 0;
    for (int i = 0; i < 7; i++) {
        int ok = (i == 2 || i == 3) ? is_upper_char(s[i]) : is_digit_char(s[i]);
        if (!ok) return 0;
    }
    return 1;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    static char s[32];
    while (t--) {
        scanf("%31s", s);
        puts(is_valid_roll(s) ? "VALID" : "INVALID");
    }
    return 0;
}
