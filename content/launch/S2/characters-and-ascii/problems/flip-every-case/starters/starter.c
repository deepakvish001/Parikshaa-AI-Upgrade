#include <stdio.h>
#include <string.h>

static char s[100010];
static char res[100010];

/* Return c with its case flipped if it is a letter; return any other character unchanged. */
char flip_letter(char c) {
    /* TODO: your code here */
    return c;
}

/* Write the flipped line into out: every character of line goes through flip_letter. */
void flip_line(const char *line, char *out) {
    /* TODO: your code here */
    out[0] = '\0';
}

int main(void) {
    if (fgets(s, sizeof s, stdin) == NULL) return 0;
    s[strcspn(s, "\r\n")] = '\0';
    flip_line(s, res);
    printf("%s\n", res);
    return 0;
}
