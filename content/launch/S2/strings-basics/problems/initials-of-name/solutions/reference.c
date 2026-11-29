#include <stdio.h>
#include <string.h>

/* A small letter moves up by the same gap as 'a' to 'A'; anything else stays. */
char to_upper(char ch) {
    if (ch >= 'a' && ch <= 'z') return (char)(ch - 'a' + 'A');
    return ch;
}

/* A word starts at a letter that is at index 0 or has a space just before it. */
void initials_of(const char *name, char *r) {
    int n = (int)strlen(name), len = 0;
    for (int i = 0; i < n; i++) {
        if (name[i] != ' ' && (i == 0 || name[i - 1] == ' ')) {
            if (len > 0) r[len++] = '.';
            r[len++] = to_upper(name[i]);
        }
    }
    r[len] = '\0';
}

int main(void) {
    static char line[256], r[64];
    if (!fgets(line, sizeof line, stdin)) return 0;
    int t;
    sscanf(line, "%d", &t);
    while (t--) {
        if (!fgets(line, sizeof line, stdin)) break;
        line[strcspn(line, "\r\n")] = '\0';
        initials_of(line, r);
        printf("%s\n", r);
    }
    return 0;
}
