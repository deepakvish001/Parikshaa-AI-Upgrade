#include <stdio.h>
#include <string.h>

/* Return 1 if s is a valid roll number: exactly 7 characters, 2 digits,
   2 capital letters, then 3 digits. Else return 0. */
int is_valid_roll(const char *s) {
    /* TODO: your code here */
    return 0;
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
