#include <stdio.h>
#include <string.h>

/* Odd length: one middle character. Even length: the two middle characters.
   The answer is written into part, which ends with '\0'. */
void middle_part(const char *s, char *part) {
    int n = (int)strlen(s);
    int mid = n / 2;
    if (n % 2 == 1) {
        part[0] = s[mid];
        part[1] = '\0';
    } else {
        part[0] = s[mid - 1];
        part[1] = s[mid];
        part[2] = '\0';
    }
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
