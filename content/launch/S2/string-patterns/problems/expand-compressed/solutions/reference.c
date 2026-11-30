#include <stdio.h>
#include <string.h>

/* i is the index of a letter. j walks over the digits after it and builds the number,
   one digit at a time: num = num * 10 + digit. Then the letter is written num times,
   and the next pair starts at j, where the digits ended. */
void expand_word(const char *s, char *r) {
    int n = (int)strlen(s), len = 0;
    int i = 0;
    while (i < n) {
        char ch = s[i];
        int j = i + 1;
        int num = 0;
        while (j < n && s[j] >= '0' && s[j] <= '9') {
            num = num * 10 + (s[j] - '0');
            j++;
        }
        for (int k = 0; k < num; k++) r[len++] = ch;
        i = j;
    }
    r[len] = '\0';
}

int main(void) {
    static char s[8192], r[2048];
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        if (scanf("%8191s", s) != 1) break;
        expand_word(s, r);
        printf("%s\n", r);
    }
    return 0;
}
