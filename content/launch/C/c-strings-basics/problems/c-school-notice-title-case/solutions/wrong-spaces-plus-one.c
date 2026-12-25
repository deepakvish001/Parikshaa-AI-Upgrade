#include <ctype.h>
#include <stdio.h>
#include <string.h>

int titleCase(char *line) {
    int words = 0;
    int atStart = 1;
    for (int i = 0; line[i] != '\0'; i++) {
        unsigned char c = (unsigned char)line[i];
        if (c == ' ') {
            atStart = 1;
        } else if (atStart) {
            line[i] = (char)toupper(c);
            words++;
            atStart = 0;
        } else {
            line[i] = (char)tolower(c);
        }
    }
    words = 1;
    for (int i = 0; line[i] != '\0'; i++)
        if (line[i] == ' ') words++;
    return words;
}

int main(void) {
    char line[256];
    if (fgets(line, sizeof line, stdin) == NULL) return 0;
    int n = 0;
    if (sscanf(line, "%d", &n) != 1) return 0;
    while (n--) {
        if (fgets(line, sizeof line, stdin) == NULL) line[0] = '\0';
        line[strcspn(line, "\n")] = '\0';
        int words = titleCase(line);
        printf("%d [%s]\n", words, line);
    }
    return 0;
}
