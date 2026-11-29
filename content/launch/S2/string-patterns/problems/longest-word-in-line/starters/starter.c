#include <stdio.h>
#include <string.h>

/* Find the longest word of line (the first one if several are equally long).
   Put the index where it starts into *start and return its length.
   Words are separated by one or more spaces, and the line can start or end with spaces. */
int longest_word(const char *line, int *start) {
    /* TODO: your code here */
    *start = 0;
    return 0;
}

int main(void) {
    static char line[100010];
    if (!fgets(line, sizeof line, stdin)) return 0;
    line[strcspn(line, "\r\n")] = '\0';
    int start;
    int len = longest_word(line, &start);
    printf("%.*s %d\n", len, line + start, len);
    return 0;
}
