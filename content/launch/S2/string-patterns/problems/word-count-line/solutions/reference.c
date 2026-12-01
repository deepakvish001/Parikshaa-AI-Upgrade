#include <stdio.h>
#include <string.h>

/* A word starts at index i when line[i] is not a space and i is 0 or line[i - 1] is a space. */
int count_words(const char *line) {
    int count = 0;
    for (int i = 0; line[i] != '\0'; i++) {
        if (line[i] != ' ' && (i == 0 || line[i - 1] == ' ')) count++;
    }
    return count;
}

int main(void) {
    static char line[100010];
    if (!fgets(line, sizeof line, stdin)) return 0;
    line[strcspn(line, "\r\n")] = '\0';
    printf("%d\n", count_words(line));
    return 0;
}
