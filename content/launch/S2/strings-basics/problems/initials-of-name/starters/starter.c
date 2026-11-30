#include <stdio.h>
#include <string.h>

/* Write into r the capital first letter of every word in name, joined by dots, like "R.K.S".
   Words can be separated by more than one space, and the line can start with spaces. */
void initials_of(const char *name, char *r) {
    /* TODO: your code here */
    r[0] = '\0';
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
