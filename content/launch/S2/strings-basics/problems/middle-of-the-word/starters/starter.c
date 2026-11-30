#include <stdio.h>
#include <string.h>

/* Write the middle character of s (odd length) or the two middle characters (even length)
   into part, and end it with '\0'. */
void middle_part(const char *s, char *part) {
    /* TODO: your code here */
    part[0] = '?';
    part[1] = '\0';
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    static char s[64];
    char part[3];
    while (t--) {
        scanf("%63s", s);
        middle_part(s, part);
        printf("%s\n", part);
    }
    return 0;
}
