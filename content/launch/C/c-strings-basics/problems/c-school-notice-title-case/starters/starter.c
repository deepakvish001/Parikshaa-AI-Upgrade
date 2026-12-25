#include <ctype.h>
#include <stdio.h>
#include <string.h>

int titleCase(char *line) {
// TODO: your code here
return 0;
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
