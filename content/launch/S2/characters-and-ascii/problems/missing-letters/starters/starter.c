#include <stdio.h>
#include <string.h>

static char s[100005];

/* Write into res the letters a to z that never show up in s, in alphabet order, or "NONE". */
void missing_letters(const char *s, char *res) {
    /* TODO: your code here */
    strcpy(res, "NONE");
}

int main(void) {
    char res[32];
    if (scanf("%100000s", s) != 1) return 0;
    missing_letters(s, res);
    printf("%s\n", res);
    return 0;
}
