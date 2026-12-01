#include <stdio.h>
#include <string.h>
#include <ctype.h>

/* Change line in place: a letter starts a word when it is at index 0 or right after a space. */
void capitalise_words(char *line) {
    for (int i = 0; line[i] != '\0'; i++) {
        if (i == 0 || line[i - 1] == ' ') line[i] = (char)toupper((unsigned char)line[i]);
    }
}

int main(void) {
    static char line[100010];
    if (!fgets(line, sizeof line, stdin)) return 0;
    line[strcspn(line, "\r\n")] = '\0';
    capitalise_words(line);
    printf("%s\n", line);
    return 0;
}
