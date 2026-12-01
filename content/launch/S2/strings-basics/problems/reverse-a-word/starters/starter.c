#include <stdio.h>
#include <string.h>

/* Write the characters of s into r in the opposite order, and end r with '\0'. */
void reverse_word(const char *s, char *r) {
    /* TODO: your code here */
    r[0] = '\0';
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    static char s[64], r[64];
    while (t--) {
        scanf("%63s", s);
        reverse_word(s, r);
        printf("%s\n", r);
    }
    return 0;
}
