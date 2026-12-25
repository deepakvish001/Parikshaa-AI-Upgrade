#include <stdio.h>
#include <string.h>

int squeeze(char *s) {
// TODO: your code here
return 0;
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
