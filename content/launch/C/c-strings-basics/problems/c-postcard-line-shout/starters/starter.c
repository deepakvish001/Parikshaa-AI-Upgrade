#include <ctype.h>
#include <stdio.h>

void shout(char *line) {
    // TODO: your code here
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
