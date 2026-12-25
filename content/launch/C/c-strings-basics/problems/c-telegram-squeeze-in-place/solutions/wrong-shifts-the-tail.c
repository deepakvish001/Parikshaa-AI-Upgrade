#include <stdio.h>
#include <string.h>

int squeeze(char *s) {
    int i = 0;
    while (s[i] != '\0') {
        char n = s[i + 1];
        if (s[i] == ' ' && (i == 0 || n == ' ' || n == '\0' || n == '.' || n == ',' || n == '?')) {
            for (int j = i; s[j] != '\0'; j++) s[j] = s[j + 1];
            if (i > 0 && n != ' ') i--;
        } else {
            i++;
        }
    }
    return i;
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
