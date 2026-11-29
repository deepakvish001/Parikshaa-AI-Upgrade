#include <stdio.h>
#include <string.h>

/* Write into r the words of line from the last to the first, with exactly one space between two words
   and no space at the start or the end. The line can have extra spaces anywhere. */
void reverse_words(const char *line, char *r) {
    /* TODO: your code here */
    r[0] = '\0';
}

int main(void) {
    static char line[100010], r[100010];
    if (!fgets(line, sizeof line, stdin)) return 0;
    line[strcspn(line, "\r\n")] = '\0';
    reverse_words(line, r);
    printf("%s\n", r);
    return 0;
}
