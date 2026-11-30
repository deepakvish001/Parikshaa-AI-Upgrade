#include <stdio.h>
#include <string.h>

static char s[100005];

/* Write into res the letters that never show up in s, in order, or "NONE". */
void missing_letters(const char *s, char *res) {
    int seen[26] = {0};
    for (int i = 0; s[i] != '\0'; i++) seen[s[i] - 'a'] = 1;
    int len = 0;
    for (int i = 0; i < 26; i++) {
        if (!seen[i]) res[len++] = (char)('a' + i);
    }
    res[len] = '\0';
    if (len == 0) strcpy(res, "NONE");
}

int main(void) {
    char res[32];
    if (scanf("%100000s", s) != 1) return 0;
    missing_letters(s, res);
    printf("%s\n", res);
    return 0;
}
