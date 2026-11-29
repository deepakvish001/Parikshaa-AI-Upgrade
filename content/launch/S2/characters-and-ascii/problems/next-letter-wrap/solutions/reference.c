#include <stdio.h>
#include <string.h>

static char s[100005];
static char res[100005];

/* Position 0..25, one step forward, and % 26 sends 'z' (25 + 1 = 26) back to 'a' (0). */
char next_letter(char c) {
    int pos = c - 'a';
    return (char)('a' + (pos + 1) % 26);
}

/* Writes the shifted word into res. */
void shift_word(const char *word, char *out) {
    int n = (int)strlen(word);
    for (int i = 0; i < n; i++) out[i] = next_letter(word[i]);
    out[n] = '\0';
}

int main(void) {
    if (scanf("%100004s", s) != 1) return 0;
    shift_word(s, res);
    printf("%s\n", res);
    return 0;
}
