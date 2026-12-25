#include <ctype.h>
#include <stdio.h>

void shout(char *line) {
    for (int i = 0; line[i] != '\0' && line[i] != ' '; i++) {
        if (line[i] == '\n') line[i] = '\0';
        else line[i] = (char)toupper((unsigned char)line[i]);
        if (line[i] == '\0') break;
    }
}

int main(void) {
    char line[128];
    int t = 0;
    if (fgets(line, sizeof line, stdin) == NULL || sscanf(line, "%d", &t) != 1) return 0;
    while (t-- > 0) {
        if (fgets(line, sizeof line, stdin) == NULL) return 0;
        shout(line);
        printf("[%s]\n", line);
    }
    return 0;
}
