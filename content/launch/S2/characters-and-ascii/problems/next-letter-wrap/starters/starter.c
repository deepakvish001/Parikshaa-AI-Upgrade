#include <stdio.h>
#include <string.h>

static char s[100005];
static char res[100005];

/* Return the letter after c. After 'z' comes 'a'. */
char next_letter(char c) {
    /* TODO: your code here */
    return c;
}

/* Write the shifted word into out: every letter replaced by next_letter of it. */
void shift_word(const char *word, char *out) {
    /* TODO: your code here */
    out[0] = '\0';
}

int main(void) {
    if (scanf("%100004s", s) != 1) return 0;
    shift_word(s, res);
    printf("%s\n", res);
    return 0;
}
