#include <stdio.h>
#include <string.h>

int squeeze(char *s) {
    int w = 0;
    for (int r = 0; s[r] != '\0'; r++) {
        char c = s[r];
        if (c == ' ') {
            if (w > 0 && s[w - 1] != ' ') s[w++] = ' ';
            continue;
        }
        if (w > 0 && s[w - 1] == ' ' && (c == '.' || c == ',' || c == '?')) w--;
        s[w++] = c;
    }
    s[w] = '\0';
    return w;
}

static char line[200010];

int main(void) {
    if (fgets(line, sizeof line, stdin) == NULL) return 0;
    int t = 0;
    if (sscanf(line, "%d", &t) != 1) return 0;
    while (t--) {
        if (fgets(line, sizeof line, stdin) == NULL) line[0] = '\0';
        line[strcspn(line, "\n")] = '\0';
        int len = squeeze(line);
        printf("%d [%s]\n", len, line);
    }
    return 0;
}
