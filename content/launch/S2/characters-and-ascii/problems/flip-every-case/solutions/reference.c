#include <stdio.h>
#include <string.h>

static char s[100010];
static char res[100010];

/* Check the group first. Only letters change; everything else comes back as it is. */
char flip_letter(char c) {
    if (c >= 'a' && c <= 'z') return (char)(c - 'a' + 'A');
    if (c >= 'A' && c <= 'Z') return (char)(c - 'A' + 'a');
    return c;
}

/* Writes the flipped line into out. */
void flip_line(const char *line, char *out) {
    int n = (int)strlen(line);
    for (int i = 0; i < n; i++) out[i] = flip_letter(line[i]);
    out[n] = '\0';
}

int main(void) {
    if (fgets(s, sizeof s, stdin) == NULL) return 0;
    s[strcspn(s, "\r\n")] = '\0';
    flip_line(s, res);
    printf("%s\n", res);
    return 0;
}
